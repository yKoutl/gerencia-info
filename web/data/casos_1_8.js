window.CASOS_1_8 = [
  {
    id: "caso-1",
    group: "Casos 1 al 8",
    sourceFile: "03_casos/01_casos_1_al_8/Caso 1 y 2.docx",
    numberLabel: "Caso 1",
    title: "Migración de ERP a una plataforma cloud — Distribuciones Andinas S.A.",
    indicators: ["TCO", "ROI", "PRI", "VAN", "TIR"],
    verdict: "VIABLE — Aprobar",
    verdictType: "positive",
    enunciado:
      "Distribuciones Andinas S.A. comercializa equipos tecnológicos mediante 12 sucursales. Actualmente opera un ERP instalado en servidores propios, pero presenta interrupciones, información duplicada y dificultades para integrar ventas, inventarios y finanzas.\n\n" +
      "La gerencia evalúa migrar el ERP a una plataforma cloud durante un horizonte de cinco años. La solución requiere una inversión inicial y costos operativos crecientes. También generará ahorros y beneficios comerciales. En el tercer año será necesaria una actualización extraordinaria de integración y ciberseguridad.\n\n" +
      "Los beneficios incluyen reducción de horas de conciliación, eliminación del mantenimiento de servidores, menores errores en pedidos, reducción de quiebres de inventario y mejora del margen comercial.\n\n" +
      "Condición financiera obligatoria: Horizonte de evaluación = 5 años. Tasa de descuento (k) = 12% anual.",
    dataTables: [
      {
        title: "Condiciones financieras del proyecto",
        headers: ["Parámetro", "Valor"],
        rows: [
          ["Horizonte de evaluación", "5 años (Año 0 a Año 5)"],
          ["Tasa de descuento (k)", "12% anual"],
          ["Inversión inicial (Año 0)", "USD 85,000"],
          ["Actualización extraordinaria (Año 3)", "USD 15,000"],
          ["Valor residual (Año 5)", "USD 5,000"]
        ]
      },
      {
        title: "Inversión inicial, Año 0",
        headers: ["Concepto", "Importe"],
        rows: [
          ["Implementación y configuración", "USD 40,000"],
          ["Migración y depuración de datos", "USD 20,000"],
          ["Integraciones con CRM y comercio electrónico", "USD 15,000"],
          ["Capacitación y gestión del cambio", "USD 10,000"],
          ["INVERSIÓN INICIAL TOTAL", "USD 85,000"]
        ]
      },
      {
        title: "Costos y beneficios proyectados (Años 1 a 5)",
        headers: ["Año", "Costos operativos", "Beneficios económicos", "Costo extraordinario", "Valor residual"],
        rows: [
          ["1", "USD 32,000", "USD 48,000", "USD 0", "USD 0"],
          ["2", "USD 34,000", "USD 58,000", "USD 0", "USD 0"],
          ["3", "USD 36,000", "USD 68,000", "USD 15,000", "USD 0"],
          ["4", "USD 38,000", "USD 76,000", "USD 0", "USD 0"],
          ["5", "USD 40,000", "USD 82,000", "USD 0", "USD 5,000"]
        ]
      }
    ],
    steps: [
      {
        title: "Pregunta 1: Cálculo del TCO de la solución durante los cinco años",
        formula: "TCO = Inversión inicial (Año 0) + Σ Costos operativos (Años 1–5) + Σ Costos extraordinarios",
        calculation:
          "1. Inversión inicial (Año 0): 40,000 + 20,000 + 15,000 + 10,000 = USD 85,000\n" +
          "2. Suma de costos operativos (Años 1 a 5): 32,000 + 34,000 + 36,000 + 38,000 + 40,000 = USD 180,000\n" +
          "3. Costos extraordinarios (Año 3 — actualización de integración y ciberseguridad): USD 15,000\n" +
          "4. TCO total a 5 años: 85,000 + 180,000 + 15,000 = USD 280,000",
        table: {
          headers: ["Año", "Inversión inicial", "Costos operativos", "Costo extraordinario", "Costo total anual"],
          rows: [
            ["0", "USD 85,000", "USD 0", "USD 0", "USD 85,000"],
            ["1", "USD 0", "USD 32,000", "USD 0", "USD 32,000"],
            ["2", "USD 0", "USD 34,000", "USD 0", "USD 34,000"],
            ["3", "USD 0", "USD 36,000", "USD 15,000", "USD 51,000"],
            ["4", "USD 0", "USD 38,000", "USD 0", "USD 38,000"],
            ["5", "USD 0", "USD 40,000", "USD 0", "USD 40,000"],
            ["TOTAL TCO", "USD 85,000", "USD 180,000", "USD 15,000", "USD 280,000"]
          ]
        },
        result: "TCO (5 años) = USD 280,000",
        meaning:
          "Operar y mantener el ERP cloud durante todo su ciclo de vida de 5 años costará realmente USD 280,000 —más del triple de la inversión inicial de USD 85,000—. La inversión inicial representa solo el 30.36% del costo total, mientras que los costos recurrentes y extraordinarios representan el 69.64%."
      },
      {
        title: "Pregunta 2: Cálculo del beneficio económico total y del ROI acumulado",
        formula: "Beneficio Total = Σ Beneficios operativos + Valor residual  |  ROI = [(Beneficio Total − TCO) / TCO] × 100",
        calculation:
          "1. Beneficios económicos operativos (Años 1 a 5): 48,000 + 58,000 + 68,000 + 76,000 + 82,000 = USD 332,000\n" +
          "2. Valor residual (Año 5): USD 5,000\n" +
          "3. Beneficio económico total (incluyendo valor residual): 332,000 + 5,000 = USD 337,000\n" +
          "4. Ganancia neta acumulada (con valor residual): 337,000 − 280,000 = USD 57,000\n" +
          "5. ROI acumulado (CON valor residual — criterio completo): [(337,000 − 280,000) / 280,000] × 100 = (57,000 / 280,000) × 100 = 20.36%\n\n" +
          "Nota metodológica (ROI SIN valor residual): Si se evalúan únicamente los beneficios operativos (USD 332,000):\n" +
          "   Ganancia neta sin VR = 332,000 − 280,000 = USD 52,000\n" +
          "   ROI sin VR = (52,000 / 280,000) × 100 = 18.57%",
        table: {
          headers: ["Criterio", "Beneficios totales", "TCO (5 años)", "Ganancia neta", "ROI acumulado"],
          rows: [
            ["Con valor residual (recomendado)", "USD 337,000", "USD 280,000", "USD 57,000", "20.36%"],
            ["Sin valor residual (solo operativos)", "USD 332,000", "USD 280,000", "USD 52,000", "18.57%"]
          ]
        },
        result: "Beneficio total = USD 337,000 (USD 332,000 sin VR) | ROI = 20.36% (18.57% sin VR)",
        meaning:
          "Por cada dólar invertido en el ciclo completo del ERP (TCO de USD 280,000), la empresa recupera ese dólar y genera 20.36 centavos adicionales de ganancia neta acumulada en 5 años (18.57 centavos si no se considera el valor residual). Sin embargo, el ROI por sí solo no considera el valor del dinero en el tiempo."
      },
      {
        title: "Pregunta 3: Cálculo de flujos netos de caja y PRI tradicional",
        formula: "FNC_t = Beneficio_t + Valor Residual_t − Costo Operativo_t − Costo Extraordinario_t  |  PRI = Año anterior + (Inversión pendiente / FNC del año de recuperación)",
        calculation:
          "Primero construimos el Flujo Neto de Caja (FNC) de cada año:\n" +
          "• Año 0: −USD 85,000\n" +
          "• Año 1: 48,000 − 32,000 = +USD 16,000  →  Acumulado entradas = 16,000 (Saldo por recuperar: −69,000)\n" +
          "• Año 2: 58,000 − 34,000 = +USD 24,000  →  Acumulado entradas = 40,000 (Saldo por recuperar: −45,000)\n" +
          "• Año 3: 68,000 − 36,000 − 15,000 = +USD 17,000  →  Acumulado entradas = 57,000 (Saldo por recuperar: −28,000)\n" +
          "• Año 4: 76,000 − 38,000 = +USD 38,000  →  Acumulado entradas = 95,000 (Saldo: +10,000 → ¡Se recupera en el Año 4!)\n" +
          "• Año 5: 82,000 + 5,000 − 40,000 = +USD 47,000  →  Acumulado entradas = 142,000 (Saldo final: +57,000)\n\n" +
          "Cálculo exacto del PRI tradicional:\n" +
          "• Al cierre del Año 3 se han recuperado USD 57,000 de los USD 85,000 invertidos.\n" +
          "• Saldo pendiente por recuperar = 85,000 − 57,000 = USD 28,000.\n" +
          "• Fracción del Año 4 necesaria = 28,000 / 38,000 = 0.7368 años (≈ 0.74 años).\n" +
          "• PRI = 3 + 0.74 = 3.74 años (equivalente a 3 años y 8.8 meses, aproximadamente 3 años y 9 meses).",
        table: {
          headers: ["Año", "Ingresos (Ben + VR)", "Egresos (Op + Ext)", "Flujo Neto (FNC)", "FNC Acumulado", "Saldo vs Inversión"],
          rows: [
            ["0", "USD 0", "USD 85,000", "−USD 85,000", "USD 0", "−USD 85,000"],
            ["1", "USD 48,000", "USD 32,000", "USD 16,000", "USD 16,000", "−USD 69,000"],
            ["2", "USD 58,000", "USD 34,000", "USD 24,000", "USD 40,000", "−USD 45,000"],
            ["3", "USD 68,000", "USD 51,000", "USD 17,000", "USD 57,000", "−USD 28,000"],
            ["4", "USD 76,000", "USD 38,000", "USD 38,000", "USD 95,000", "+USD 10,000"],
            ["5", "USD 87,000", "USD 40,000", "USD 47,000", "USD 142,000", "+USD 57,000"]
          ]
        },
        result: "PRI tradicional = 3.74 años (≈ 3 años y 9 meses)",
        meaning:
          "La inversión inicial de USD 85,000 se recupera en el cuarto año de operación, dejando más de 1.26 años de flujos netos libres dentro del horizonte de 5 años. El costo extraordinario de USD 15,000 en el Año 3 ralentiza la recuperación, pero no impide recuperar el capital antes del Año 4."
      },
      {
        title: "Pregunta 4: Cálculo del VAN al 12% anual (y TIR de referencia)",
        formula: "VAN = −I₀ + Σ [ FNC_t / (1 + 0.12)^t ]  para t = 1..5",
        calculation:
          "Descontamos cada flujo neto de caja a la tasa k = 12% (0.12):\n" +
          "• Año 1: (1.12)^1 = 1.120000  →  VP₁ = 16,000 / 1.120000 = USD 14,285.71\n" +
          "• Año 2: (1.12)^2 = 1.254400  →  VP₂ = 24,000 / 1.254400 = USD 19,132.65\n" +
          "• Año 3: (1.12)^3 = 1.404928  →  VP₃ = 17,000 / 1.404928 = USD 12,100.26\n" +
          "• Año 4: (1.12)^4 = 1.573519  →  VP₄ = 38,000 / 1.573519 = USD 24,149.69\n" +
          "• Año 5: (1.12)^5 = 1.762342  →  VP₅ = 47,000 / 1.762342 = USD 26,669.06\n\n" +
          "Suma de Valores Presentes (VP₁ a VP₅):\n" +
          "   14,285.71 + 19,132.65 + 12,100.26 + 24,149.69 + 26,669.06 = USD 96,337.38\n\n" +
          "Cálculo del VAN:\n" +
          "   VAN = 96,337.38 − 85,000.00 = +USD 11,337.38\n\n" +
          "Indicador complementario (TIR): La tasa que hace VAN = 0 es TIR = 16.37% anual (supera el 12% exigido en 4.37 puntos porcentuales).",
        table: {
          headers: ["Año (t)", "Flujo Neto (FNC)", "Factor (1.12)^t", "Valor Presente (VP)"],
          rows: [
            ["0", "−USD 85,000.00", "1.000000", "−USD 85,000.00"],
            ["1", "USD 16,000.00", "1.120000", "USD 14,285.71"],
            ["2", "USD 24,000.00", "1.254400", "USD 19,132.65"],
            ["3", "USD 17,000.00", "1.404928", "USD 12,100.26"],
            ["4", "USD 38,000.00", "1.573519", "USD 24,149.69"],
            ["5", "USD 47,000.00", "1.762342", "USD 26,669.06"],
            ["Suma VP (Años 1–5)", "USD 142,000.00", "—", "USD 96,337.38"],
            ["VAN (al 12%)", "—", "—", "+USD 11,337.38"]
          ]
        },
        result: "VAN (12%) = +USD 11,337.38 | TIR = 16.37%",
        meaning:
          "Al ser el VAN estrictamente positivo (+USD 11,337.38), el proyecto no solo recupera la inversión de USD 85,000 y cubre el costo de oportunidad del capital del 12% anual, sino que además crea USD 11,337.38 de valor económico neto en dinero de hoy."
      },
      {
        title: "Cálculo paso a paso de la TIR (Tanteo + Interpolación)",
        formula: "0 = −85,000 + 16,000/(1+r)¹ + 24,000/(1+r)² + 17,000/(1+r)³ + 38,000/(1+r)⁴ + 47,000/(1+r)⁵  |  TIR ≈ k₁ + (k₂ − k₁) × [VAN₁ / (VAN₁ − VAN₂)]",
        calculation:
          "Como hay 5 años, la TIR no se despeja directo: buscamos dos tasas consecutivas donde el VAN cambie de positivo a negativo (como al 12% dio +11,337.38, subimos la tasa):\n\n" +
          "1) Prueba con k₁ = 16% (0.16):\n" +
          "   • VP₁ = 16,000 / 1.16¹ = 13,793.10  |  VP₂ = 24,000 / 1.16² = 17,835.91\n" +
          "   • VP₃ = 17,000 / 1.16³ = 10,891.18  |  VP₄ = 38,000 / 1.16⁴ = 20,987.06  |  VP₅ = 47,000 / 1.16⁵ = 22,377.31\n" +
          "   • Σ VP(16%) = USD 85,884.57  →  VAN₁ = 85,884.57 − 85,000 = +USD 884.57 (> 0)\n\n" +
          "2) Prueba con k₂ = 17% (0.17):\n" +
          "   • VP₁ = 16,000 / 1.17¹ = 13,675.21  |  VP₂ = 24,000 / 1.17² = 17,532.33\n" +
          "   • VP₃ = 17,000 / 1.17³ = 10,614.30  |  VP₄ = 38,000 / 1.17⁴ = 20,278.70  |  VP₅ = 47,000 / 1.17⁵ = 21,437.22\n" +
          "   • Σ VP(17%) = USD 83,537.76  →  VAN₂ = 83,537.76 − 85,000 = −USD 1,462.24 (< 0)\n\n" +
          "3) Interpolación lineal entre 16% y 17%:\n" +
          "   TIR ≈ 16% + (17% − 16%) × [884.57 / (884.57 − (−1,462.24))]\n" +
          "   TIR ≈ 16% + (884.57 / 2,346.81) = 16% + 0.38% = 16.38%\n\n" +
          "4) Exacto en Excel: =TIR(-85000; 16000; 24000; 17000; 38000; 47000) = 16.37%",
        result: "TIR = 16.37% anual (interpolado: 16.38%) > k = 12%",
        meaning: "La rentabilidad anual real (16.37%) supera la tasa exigida (12%) con un margen de seguridad de +4.37 puntos porcentuales."
      },
      {
        title: "Pregunta 5: Viabilidad financiera y recomendación gerencial",
        formula: "Criterio de decisión: VAN > 0, TIR > k (12%), ROI > 0 y PRI dentro del horizonte (< 5 años)",
        calculation:
          "Verificación integral de indicadores:\n" +
          "• VAN = +USD 11,337.38 (> 0 → Crea valor)\n" +
          "• TIR = 16.37% (> 12% de tasa de descuento → Margen de seguridad de +4.37%)\n" +
          "• ROI = 20.36% con VR / 18.57% sin VR (Positivo)\n" +
          "• PRI = 3.74 años (Recupera dentro de los 5 años, antes del cierre del Año 4)\n" +
          "• Beneficio estratégico: Elimina interrupciones del ERP on-premise y unifica ventas, inventarios y finanzas en las 12 sucursales.",
        result: "VIABLE — Recomendar APROBAR la migración del ERP a cloud",
        meaning:
          "El proyecto es financieramente viable y estratégicamente necesario. Debe aprobarse con dos controles gerenciales: (1) presupuestar desde hoy la reserva para la actualización de USD 15,000 del Año 3, y (2) monitorear que los costos operativos cloud no excedan la proyección, dado que el margen del VAN (USD 11,337.38) es positivo pero moderado."
      },
      {
        title: "Pregunta 6: ¿Por qué un proyecto puede tener ROI positivo y, al mismo tiempo, VAN negativo?",
        formula: "ROI ignora el factor 1 / (1 + k)^t  vs.  VAN descuenta cada flujo según k y el año t",
        calculation:
          "Ejemplo conceptual aplicado a este mismo caso:\n" +
          "• En el Caso 1, el ROI es +20.36% porque la suma nominal de beneficios (USD 337,000) supera al TCO nominal (USD 280,000) en USD 57,000.\n" +
          "• Si la tasa de descuento exigida por los accionistas fuera 20% en lugar de 12%, el ROI seguiría siendo exactamente +20.36% (porque el ROI no usa la tasa k), pero el VAN se volvería negativo (porque la TIR es 16.37% < 20%).",
        result: "Porque el ROI suma dinero nominal sin descontar el tiempo ni el costo de oportunidad del capital (k)",
        meaning:
          "Un proyecto puede ganar dinero en términos nominales (ROI > 0), pero si sus beneficios llegan muy tarde o a una tasa inferior al rendimiento mínimo exigido por la empresa (k), el valor presente de esos flujos futuros termina siendo menor que la inversión inicial (VAN < 0). En esa situación, el proyecto destruye valor relativo y NO debe aprobarse."
      }
    ],
    meaningGlobal:
      "La migración del ERP a la nube en Distribuciones Andinas S.A. es financieramente viable (VAN = +USD 11,337.38, TIR = 16.37% > 12%, ROI = 20.36% y PRI = 3.74 años). Aunque el TCO a 5 años alcanza USD 280,000 y existe un bache de caja en el Año 3 por la actualización de ciberseguridad de USD 15,000, los beneficios crecientes de integrar las 12 sucursales compensan los costos y generan valor neto real. Se recomienda aprobar con control estricto de los costos operativos anuales.",
    importantParts: [
      "TCO vs. Inversión inicial: La inversión inicial (USD 85,000) es solo el 30.4% del costo real (USD 280,000). Siempre incluir costos operativos y extraordinarios.",
      "ROI con y sin valor residual: Con valor residual (USD 5,000) el ROI es 20.36%; sin valor residual es 18.57%. En examen, aclarar explícitamente si se incluye el valor residual en el beneficio total.",
      "El Año 3 incluye un costo extraordinario de USD 15,000 que reduce el flujo neto de ese año a USD 17,000; olvidarlo altera tanto el TCO como el PRI y el VAN.",
      "Pregunta clásica de examen (Pregunta 6): ROI positivo + VAN negativo ocurre cuando la rentabilidad nominal existe, pero es menor que la tasa de descuento k (es decir, 0 < TIR < k)."
    ]
  },
  {
    id: "caso-2",
    group: "Casos 1 al 8",
    sourceFile: "03_casos/01_casos_1_al_8/Caso 1 y 2.docx",
    numberLabel: "Caso 2",
    title: "Automatización de un centro de distribución — Logística Integral del Pacífico S.A.",
    indicators: ["TCO", "ROI", "PRI", "VAN", "TIR"],
    verdict: "VIABLE — Aprobar",
    verdictType: "positive",
    enunciado:
      "Logística Integral del Pacífico S.A. opera un centro de distribución de productos tecnológicos. La empresa presenta errores de picking, diferencias de inventario, baja trazabilidad y altos costos de horas extra.\n\n" +
      "La gerencia evalúa implementar lectores de códigos de barras, terminales móviles, sensores IoT, un sistema WMS, analítica de inventario e integración con el ERP corporativo. En el segundo año deberá ejecutarse una actualización extraordinaria de ciberseguridad. Al final del año 5, parte del hardware podrá venderse como equipo usado.\n\n" +
      "Los beneficios económicos provienen de menores errores de picking, reducción de diferencias de inventario y horas extra, menos penalidades y mayor capacidad de procesamiento sin ampliar el almacén.\n\n" +
      "Condición financiera obligatoria: Horizonte de evaluación = 5 años. Tasa de descuento (k) = 14% anual.",
    dataTables: [
      {
        title: "Condiciones financieras del proyecto",
        headers: ["Parámetro", "Valor"],
        rows: [
          ["Horizonte de evaluación", "5 años (Año 0 a Año 5)"],
          ["Tasa de descuento (k)", "14% anual"],
          ["Inversión inicial (Año 0)", "USD 160,000"],
          ["Actualización extraordinaria (Año 2)", "USD 18,000"],
          ["Valor residual de hardware (Año 5)", "USD 20,000"]
        ]
      },
      {
        title: "Inversión inicial, Año 0",
        headers: ["Concepto", "Importe"],
        rows: [
          ["Dispositivos, lectores y sensores", "USD 70,000"],
          ["Licencias e implementación del WMS", "USD 45,000"],
          ["Integración con ERP", "USD 20,000"],
          ["Adecuación de red inalámbrica", "USD 15,000"],
          ["Capacitación y gestión del cambio", "USD 10,000"],
          ["INVERSIÓN INICIAL TOTAL", "USD 160,000"]
        ]
      },
      {
        title: "Costos y beneficios proyectados (Años 1 a 5)",
        headers: ["Año", "Costos operativos", "Beneficios económicos", "Costo extraordinario", "Valor residual"],
        rows: [
          ["1", "USD 24,000", "USD 62,000", "USD 0", "USD 0"],
          ["2", "USD 26,000", "USD 76,000", "USD 18,000", "USD 0"],
          ["3", "USD 28,000", "USD 91,000", "USD 0", "USD 0"],
          ["4", "USD 30,000", "USD 103,000", "USD 0", "USD 0"],
          ["5", "USD 32,000", "USD 112,000", "USD 0", "USD 20,000"]
        ]
      }
    ],
    steps: [
      {
        title: "Pregunta 1: Cálculo del TCO de la solución durante los cinco años",
        formula: "TCO = Inversión inicial (Año 0) + Σ Costos operativos (Años 1–5) + Σ Costos extraordinarios",
        calculation:
          "1. Inversión inicial (Año 0): 70,000 + 45,000 + 20,000 + 15,000 + 10,000 = USD 160,000\n" +
          "2. Suma de costos operativos (Años 1 a 5): 24,000 + 26,000 + 28,000 + 30,000 + 32,000 = USD 140,000\n" +
          "3. Costo extraordinario (Año 2 — ciberseguridad): USD 18,000\n" +
          "4. TCO total a 5 años: 160,000 + 140,000 + 18,000 = USD 318,000",
        table: {
          headers: ["Año", "Inversión inicial", "Costos operativos", "Costo extraordinario", "Costo total anual"],
          rows: [
            ["0", "USD 160,000", "USD 0", "USD 0", "USD 160,000"],
            ["1", "USD 0", "USD 24,000", "USD 0", "USD 24,000"],
            ["2", "USD 0", "USD 26,000", "USD 18,000", "USD 44,000"],
            ["3", "USD 0", "USD 28,000", "USD 0", "USD 28,000"],
            ["4", "USD 0", "USD 30,000", "USD 0", "USD 30,000"],
            ["5", "USD 0", "USD 32,000", "USD 0", "USD 32,000"],
            ["TOTAL TCO", "USD 160,000", "USD 140,000", "USD 18,000", "USD 318,000"]
          ]
        },
        result: "TCO (5 años) = USD 318,000",
        meaning:
          "El costo total de propiedad de la automatización del centro de distribución es USD 318,000 en 5 años. A diferencia del Caso 1 (cloud), aquí la inversión inicial en hardware y WMS (USD 160,000) representa exactamente el 50.31% del TCO total."
      },
      {
        title: "Pregunta 2: Cálculo del beneficio económico total y del ROI acumulado",
        formula: "Beneficio Total = Σ Beneficios operativos + Valor residual  |  ROI = [(Beneficio Total − TCO) / TCO] × 100",
        calculation:
          "1. Beneficios económicos operativos (Años 1 a 5): 62,000 + 76,000 + 91,000 + 103,000 + 112,000 = USD 444,000\n" +
          "2. Valor residual del hardware (Año 5): USD 20,000\n" +
          "3. Beneficio económico total (incluyendo valor residual): 444,000 + 20,000 = USD 464,000\n" +
          "4. Ganancia neta acumulada (con valor residual): 464,000 − 318,000 = USD 146,000\n" +
          "5. ROI acumulado (CON valor residual — criterio completo): [(464,000 − 318,000) / 318,000] × 100 = (146,000 / 318,000) × 100 = 45.91%\n\n" +
          "Nota metodológica (ROI SIN valor residual): Si se excluye la venta de equipo usado (USD 20,000):\n" +
          "   Ganancia neta sin VR = 444,000 − 318,000 = USD 126,000\n" +
          "   ROI sin VR = (126,000 / 318,000) × 100 = 39.62%",
        table: {
          headers: ["Criterio", "Beneficios totales", "TCO (5 años)", "Ganancia neta", "ROI acumulado"],
          rows: [
            ["Con valor residual (recomendado)", "USD 464,000", "USD 318,000", "USD 146,000", "45.91%"],
            ["Sin valor residual (solo operativos)", "USD 444,000", "USD 318,000", "USD 126,000", "39.62%"]
          ]
        },
        result: "Beneficio total = USD 464,000 (USD 444,000 sin VR) | ROI = 45.91% (39.62% sin VR)",
        meaning:
          "El proyecto ofrece un retorno acumulado muy sólido: casi 46 centavos de ganancia neta por cada dólar de TCO (o 39.62% aun sin vender el hardware usado al final del año 5)."
      },
      {
        title: "Pregunta 3: Cálculo de flujos netos de caja y PRI tradicional",
        formula: "FNC_t = Beneficio_t + Valor Residual_t − Costo Operativo_t − Costo Extraordinario_t  |  PRI = Año anterior + (Pendiente / FNC año recuperación)",
        calculation:
          "Flujo Neto de Caja (FNC) por año:\n" +
          "• Año 0: −USD 160,000\n" +
          "• Año 1: 62,000 − 24,000 = +USD 38,000  →  Entradas acum = 38,000 (Saldo: −122,000)\n" +
          "• Año 2: 76,000 − 26,000 − 18,000 = +USD 32,000  →  Entradas acum = 70,000 (Saldo: −90,000)\n" +
          "• Año 3: 91,000 − 28,000 = +USD 63,000  →  Entradas acum = 133,000 (Saldo: −27,000)\n" +
          "• Año 4: 103,000 − 30,000 = +USD 73,000  →  Entradas acum = 206,000 (Saldo: +46,000 → ¡Recuperación en Año 4!)\n" +
          "• Año 5: 112,000 + 20,000 − 32,000 = +USD 100,000  →  Entradas acum = 306,000 (Saldo final: +146,000)\n\n" +
          "Cálculo exacto del PRI tradicional:\n" +
          "• Al final del Año 3 faltan por recuperar: 160,000 − 133,000 = USD 27,000.\n" +
          "• Fracción del Año 4 necesaria = 27,000 / 73,000 = 0.3699 años (≈ 0.37 años).\n" +
          "• PRI = 3 + 0.37 = 3.37 años (equivalente a 3 años y 4.4 meses).",
        table: {
          headers: ["Año", "Ingresos (Ben + VR)", "Egresos (Op + Ext)", "Flujo Neto (FNC)", "FNC Acumulado", "Saldo vs Inversión"],
          rows: [
            ["0", "USD 0", "USD 160,000", "−USD 160,000", "USD 0", "−USD 160,000"],
            ["1", "USD 62,000", "USD 24,000", "USD 38,000", "USD 38,000", "−USD 122,000"],
            ["2", "USD 76,000", "USD 44,000", "USD 32,000", "USD 70,000", "−USD 90,000"],
            ["3", "USD 91,000", "USD 28,000", "USD 63,000", "USD 133,000", "−USD 27,000"],
            ["4", "USD 103,000", "USD 30,000", "USD 73,000", "USD 206,000", "+USD 46,000"],
            ["5", "USD 132,000", "USD 32,000", "USD 100,000", "USD 306,000", "+USD 146,000"]
          ]
        },
        result: "PRI tradicional = 3.37 años (≈ 3 años y 4 meses)",
        meaning:
          "La inversión inicial de USD 160,000 se recupera en poco más de 3 años y 4 meses, dejando más de año y medio de generación neta de excedentes antes de concluir el horizonte de 5 años."
      },
      {
        title: "Pregunta 4: Cálculo del VAN al 14% anual (y TIR de referencia)",
        formula: "VAN = −I₀ + Σ [ FNC_t / (1 + 0.14)^t ]  para t = 1..5",
        calculation:
          "Descontamos cada flujo neto de caja a la tasa k = 14% (0.14):\n" +
          "• Año 1: (1.14)^1 = 1.140000  →  VP₁ = 38,000 / 1.140000 = USD 33,333.33\n" +
          "• Año 2: (1.14)^2 = 1.299600  →  VP₂ = 32,000 / 1.299600 = USD 24,622.96\n" +
          "• Año 3: (1.14)^3 = 1.481544  →  VP₃ = 63,000 / 1.481544 = USD 42,523.21\n" +
          "• Año 4: (1.14)^4 = 1.688960  →  VP₄ = 73,000 / 1.688960 = USD 43,221.86\n" +
          "• Año 5: (1.14)^5 = 1.925415  →  VP₅ = 100,000 / 1.925415 = USD 51,936.87\n\n" +
          "Suma de Valores Presentes (VP₁ a VP₅):\n" +
          "   33,333.33 + 24,622.96 + 42,523.21 + 43,221.86 + 51,936.87 = USD 195,638.23\n\n" +
          "Cálculo del VAN:\n" +
          "   VAN = 195,638.23 − 160,000.00 = +USD 35,638.23\n\n" +
          "Indicador complementario (TIR): TIR = 21.34% anual (supera ampliamente la tasa exigida del 14% en +7.34 puntos porcentuales).",
        table: {
          headers: ["Año (t)", "Flujo Neto (FNC)", "Factor (1.14)^t", "Valor Presente (VP)"],
          rows: [
            ["0", "−USD 160,000.00", "1.000000", "−USD 160,000.00"],
            ["1", "USD 38,000.00", "1.140000", "USD 33,333.33"],
            ["2", "USD 32,000.00", "1.299600", "USD 24,622.96"],
            ["3", "USD 63,000.00", "1.481544", "USD 42,523.21"],
            ["4", "USD 73,000.00", "1.688960", "USD 43,221.86"],
            ["5", "USD 100,000.00", "1.925415", "USD 51,936.87"],
            ["Suma VP (Años 1–5)", "USD 306,000.00", "—", "USD 195,638.23"],
            ["VAN (al 14%)", "—", "—", "+USD 35,638.23"]
          ]
        },
        result: "VAN (14%) = +USD 35,638.23 | TIR = 21.34%",
        meaning:
          "Incluso con una tasa de descuento exigente del 14% anual, la automatización crea USD 35,638.23 de valor neto hoy y rinde un 21.34% anual sobre el capital invertido."
      },
      {
        title: "Cálculo paso a paso de la TIR (Tanteo + Interpolación)",
        formula: "0 = −160,000 + 38,000/(1+r)¹ + 32,000/(1+r)² + 63,000/(1+r)³ + 73,000/(1+r)⁴ + 100,000/(1+r)⁵  |  TIR ≈ k₁ + (k₂ − k₁) × [VAN₁ / (VAN₁ − VAN₂)]",
        calculation:
          "Como al 14% el VAN fue muy positivo (+USD 35,638.23), subimos la tasa hasta hallar el cambio de signo:\n\n" +
          "1) Prueba con k₁ = 21% (0.21):\n" +
          "   • VP₁ = 38,000 / 1.21¹ = 31,404.96  |  VP₂ = 32,000 / 1.21² = 21,856.43\n" +
          "   • VP₃ = 63,000 / 1.21³ = 35,561.86  |  VP₄ = 73,000 / 1.21⁴ = 34,055.04  |  VP₅ = 100,000 / 1.21⁵ = 38,554.33\n" +
          "   • Σ VP(21%) = USD 161,432.61  →  VAN₁ = 161,432.61 − 160,000 = +USD 1,432.61 (> 0)\n\n" +
          "2) Prueba con k₂ = 22% (0.22):\n" +
          "   • VP₁ = 38,000 / 1.22¹ = 31,147.54  |  VP₂ = 32,000 / 1.22² = 21,499.60\n" +
          "   • VP₃ = 63,000 / 1.22³ = 34,694.53  |  VP₄ = 73,000 / 1.22⁴ = 32,952.13  |  VP₅ = 100,000 / 1.22⁵ = 36,999.93\n" +
          "   • Σ VP(22%) = USD 157,293.73  →  VAN₂ = 157,293.73 − 160,000 = −USD 2,706.27 (< 0)\n\n" +
          "3) Interpolación lineal entre 21% y 22%:\n" +
          "   TIR ≈ 21% + (22% − 21%) × [1,432.61 / (1,432.61 − (−2,706.27))]\n" +
          "   TIR ≈ 21% + (1,432.61 / 4,138.88) = 21% + 0.35% = 21.35%\n\n" +
          "4) Exacto en Excel: =TIR(-160000; 38000; 32000; 63000; 73000; 100000) = 21.34%",
        result: "TIR = 21.34% anual (interpolado: 21.35%) > k = 14%",
        meaning: "La TIR supera la tasa mínima del 14% en +7.34 puntos porcentuales, confirmando una rentabilidad robusta."
      },
      {
        title: "Pregunta 5: ¿El costo extraordinario del segundo año impide recuperar la inversión?",
        formula: "Análisis de impacto del gasto extraordinario (USD 18,000 en Año 2)",
        calculation:
          "• En el Año 2, sin el gasto de ciberseguridad, el flujo neto habría sido 76,000 − 26,000 = USD 50,000.\n" +
          "• Al absorber los USD 18,000 extraordinarios, el flujo del Año 2 baja a USD 32,000 (sigue siendo positivo).\n" +
          "• En valor presente al 14%, ese gasto extraordinario pesa: 18,000 / (1.14)^2 = USD 13,850.42.\n" +
          "• Aun descontando ese impacto, el proyecto recupera la inversión en 3.37 años (dentro del horizonte de 5 años) y conserva un VAN de +USD 35,638.23.",
        result: "NO impide recuperar la inversión",
        meaning:
          "El gasto extraordinario de ciberseguridad de USD 18,000 en el Año 2 apenas retrasa levemente el PRI (de ~3.12 años sin ese gasto a 3.37 años con él), pero no genera flujo negativo en ningún año ni compromete la rentabilidad ni la recuperación del capital."
      },
      {
        title: "Pregunta 6: Recomendación financiera al directorio",
        formula: "Síntesis ejecutiva: VAN > 0, TIR > k (21.34% > 14%), ROI = 45.91%, PRI = 3.37 años",
        calculation:
          "Argumentos financieros y operativos para el directorio:\n" +
          "1. Creación de valor robusta: VAN = +USD 35,638.23 al 14% y TIR = 21.34% (+7.34% sobre la tasa de corte).\n" +
          "2. Retorno y liquidez adecuados: ROI de 45.91% (39.62% sin valor residual) y recuperación en 3.37 años.\n" +
          "3. Resiliencia operativa: Absorbe sin problemas la inversión extraordinaria de ciberseguridad del Año 2.\n" +
          "4. Impacto estratégico: Reduce errores de picking, horas extra y penalidades, y amplía capacidad sin construir más almacén.",
        result: "RECOMENDACIÓN AL DIRECTORIO: APROBAR la inversión de USD 160,000",
        meaning:
          "El proyecto debe aprobarse. Se recomienda asegurar la ejecución oportuna de la integración WMS–ERP, incluir la partida de ciberseguridad del Año 2 en el presupuesto multianual y dar seguimiento trimestral a los KPIs de precisión de inventario y reducción de horas extra."
      }
    ],
    meaningGlobal:
      "La automatización del centro de distribución de Logística Integral del Pacífico S.A. es un proyecto altamente atractivo: supera una tasa exigente del 14% con un VAN de +USD 35,638.23, una TIR de 21.34%, un ROI acumulado de 45.91% (39.62% sin valor residual) y un PRI de 3.37 años. El desembolso extraordinario de ciberseguridad en el Año 2 (USD 18,000) es completamente absorbido por la operación. Se recomienda al directorio aprobar la inversión.",
    importantParts: [
      "El costo extraordinario de USD 18,000 ocurre en el Año 2 (no en el Año 3 como en el Caso 1): verifica siempre el año exacto antes de descontar con (1.14)^2.",
      "El valor residual de USD 20,000 en el Año 5 representa un 6.29% adicional en el ROI (45.91% con VR vs. 39.62% sin VR), pero incluso sin él el proyecto sigue siendo muy rentable.",
      "Una TIR de 21.34% frente a k = 14% brinda un colchón de seguridad de 7.34 puntos porcentuales ante eventuales desviaciones de costos o demoras.",
      "Recuerda sumar el valor residual (USD 20,000) al flujo neto del Año 5 (112,000 + 20,000 − 32,000 = USD 100,000) al calcular el VAN."
    ]
  },
  {
    id: "caso-3",
    group: "Casos 1 al 8",
    sourceFile: "03_casos/01_casos_1_al_8/Caso 3 y 4.docx",
    numberLabel: "Caso 3",
    title: "Infraestructura On-Premise vs. Cloud — EduTech Perú S.A.C.",
    indicators: ["TCO Bruto", "TCO Neto", "ROI"],
    verdict: "RECOMENDAR ALTERNATIVA B (Cloud)",
    verdictType: "compare",
    enunciado:
      "EduTech Perú S.A.C. desarrolla plataformas educativas para institutos y universidades. Actualmente opera con infraestructura on-premise instalada hace seis años. La plataforma presenta costos crecientes de mantenimiento, fallas esporádicas, limitaciones para ampliar capacidad en épocas de alta demanda y dificultades para el trabajo remoto del equipo de desarrollo.\n\n" +
      "La gerencia solicita comparar dos alternativas durante un horizonte de cinco años: renovar la infraestructura local (Alternativa A) o migrar a una infraestructura cloud (Alternativa B).\n\n" +
      "Supuestos obligatorios: Horizonte = 5 años. Año 0 = inversión inicial. Los costos y beneficios anuales se mantienen constantes. La licencia on-premise se renueva una sola vez, en el Año 3. No se consideran inflación, impuestos, depreciación, valor residual ni tasa de descuento.\n" +
      "Criterio de cálculo obligatorio: Para el ROI se utilizará el TCO bruto como denominador. Los beneficios no deben restarse antes de calcular el ROI.",
    dataTables: [
      {
        title: "Alternativa A (On-Premise) — Costos iniciales, posteriores y beneficios",
        headers: ["Rubro", "Tipo / Frecuencia", "Importe"],
        rows: [
          ["Servidores nuevos (4 unidades)", "Inicial, Año 0", "S/ 180,000"],
          ["Equipos de red y seguridad", "Inicial, Año 0", "S/ 45,000"],
          ["Licencias perpetuas", "Inicial, Año 0", "S/ 30,000"],
          ["Instalación y puesta en marcha", "Inicial, Año 0", "S/ 12,000"],
          ["Subtotal Inversión Inicial A", "Año 0", "S/ 267,000"],
          ["Mantenimiento de hardware", "Costo anual", "S/ 18,000"],
          ["Energía eléctrica", "Costo anual", "S/ 22,000"],
          ["Soporte especializado externo", "Costo anual", "S/ 30,000"],
          ["Subtotal Costo Operativo Anual A", "Años 1 a 5", "S/ 70,000 / año"],
          ["Renovación de licencias", "Una vez, Año 3", "S/ 20,000"],
          ["Ahorro por reducción de caídas", "Beneficio anual", "S/ 35,000"],
          ["Incremento de clientes por mejor respuesta", "Beneficio anual", "S/ 25,000"],
          ["Subtotal Beneficio Anual A", "Años 1 a 5", "S/ 60,000 / año"]
        ]
      },
      {
        title: "Alternativa B (Cloud) — Costos iniciales, posteriores y beneficios",
        headers: ["Rubro", "Tipo / Frecuencia", "Importe"],
        rows: [
          ["Migración de datos y aplicaciones", "Inicial, Año 0", "S/ 40,000"],
          ["Capacitación del personal", "Inicial, Año 0", "S/ 12,000"],
          ["Subtotal Inversión Inicial B", "Año 0", "S/ 52,000"],
          ["Suscripción cloud, seguridad y backup", "Costo anual", "S/ 95,000"],
          ["Capacidad adicional en alta demanda", "Costo anual", "S/ 15,000"],
          ["Monitoreo y gestión cloud", "Costo anual", "S/ 10,000"],
          ["Subtotal Costo Operativo Anual B", "Años 1 a 5", "S/ 120,000 / año"],
          ["Ahorro por eliminación de caídas", "Beneficio anual", "S/ 55,000"],
          ["Incremento de clientes por escalabilidad", "Beneficio anual", "S/ 60,000"],
          ["Ahorro de energía de servidores", "Beneficio anual", "S/ 22,000"],
          ["Ahorro por reducción de soporte", "Beneficio anual", "S/ 30,000"],
          ["Subtotal Beneficio Anual B", "Años 1 a 5", "S/ 167,000 / año"]
        ]
      }
    ],
    steps: [
      {
        title: "Pregunta 1: Tabla de costos por año (Año 0 a Año 5) para cada alternativa",
        formula: "Costo Anual_t = Costo Inicial (solo t=0) + Costos Operativos Anuales + Costo Extraordinario (solo t=3 en Alt. A)",
        calculation:
          "Alternativa A (On-Premise):\n" +
          "• Año 0: 180,000 + 45,000 + 30,000 + 12,000 = S/ 267,000\n" +
          "• Años 1, 2, 4 y 5: 18,000 + 22,000 + 30,000 = S/ 70,000 cada año\n" +
          "• Año 3: 70,000 + 20,000 (renovación de licencias) = S/ 90,000\n\n" +
          "Alternativa B (Cloud):\n" +
          "• Año 0: 40,000 + 12,000 = S/ 52,000\n" +
          "• Años 1, 2, 3, 4 y 5: 95,000 + 15,000 + 10,000 = S/ 120,000 cada año",
        table: {
          headers: ["Año", "Alt. A: On-Premise (S/)", "Alt. B: Cloud (S/)", "Diferencia (B − A)"],
          rows: [
            ["Año 0", "S/ 267,000", "S/ 52,000", "−S/ 215,000"],
            ["Año 1", "S/ 70,000", "S/ 120,000", "+S/ 50,000"],
            ["Año 2", "S/ 70,000", "S/ 120,000", "+S/ 50,000"],
            ["Año 3", "S/ 90,000", "S/ 120,000", "+S/ 30,000"],
            ["Año 4", "S/ 70,000", "S/ 120,000", "+S/ 50,000"],
            ["Año 5", "S/ 70,000", "S/ 120,000", "+S/ 50,000"],
            ["TOTAL (TCO Bruto)", "S/ 637,000", "S/ 652,000", "+S/ 15,000"]
          ]
        },
        result: "Cronograma completo Año 0 a Año 5 construido para ambas alternativas",
        meaning:
          "Se evidencia el clásico perfil CAPEX vs. OPEX: On-Premise exige un fuerte desembolso inicial (S/ 267,000) y gastos anuales menores, mientras que Cloud reduce el desembolso inicial en 80.5% (S/ 52,000) a cambio de una suscripción operativa anual más alta."
      },
      {
        title: "Pregunta 2: Cálculo del TCO bruto a cinco años — Alternativa A (On-Premise)",
        formula: "TCO Bruto A = Inversión Inicial A + (Costo Anual A × 5) + Renovación Licencias Año 3",
        calculation:
          "• Inversión inicial (Año 0) = S/ 267,000\n" +
          "• Costos operativos de 5 años = S/ 70,000 × 5 = S/ 350,000\n" +
          "• Renovación de licencias (Año 3) = S/ 20,000\n" +
          "• TCO Bruto A = 267,000 + 350,000 + 20,000 = S/ 637,000",
        result: "TCO Bruto Alternativa A (On-Premise) = S/ 637,000",
        meaning:
          "Renovar y mantener los servidores locales durante 5 años implica un desembolso bruto acumulado de S/ 637,000."
      },
      {
        title: "Pregunta 3: Cálculo del TCO bruto a cinco años — Alternativa B (Cloud)",
        formula: "TCO Bruto B = Inversión Inicial B + (Costo Anual B × 5)",
        calculation:
          "• Inversión inicial (Año 0) = 40,000 + 12,000 = S/ 52,000\n" +
          "• Costos operativos anuales = 95,000 + 15,000 + 10,000 = S/ 120,000 / año\n" +
          "• Costos operativos de 5 años = S/ 120,000 × 5 = S/ 600,000\n" +
          "• TCO Bruto B = 52,000 + 600,000 = S/ 652,000",
        result: "TCO Bruto Alternativa B (Cloud) = S/ 652,000",
        meaning:
          "En términos estrictamente de gasto bruto, Cloud cuesta S/ 15,000 más que On-Premise en 5 años (+2.35%). Elegir solo mirando el TCO bruto llevaría a un error grave si no se consideran los beneficios."
      },
      {
        title: "Pregunta 4: Cálculo de los beneficios acumulados a cinco años de cada alternativa",
        formula: "Beneficios Acumulados = Beneficio Anual × 5 años",
        calculation:
          "Alternativa A (On-Premise):\n" +
          "• Beneficio anual = 35,000 (reducción caídas) + 25,000 (incremento clientes) = S/ 60,000 / año\n" +
          "• Beneficios acumulados 5 años = 60,000 × 5 = S/ 300,000\n\n" +
          "Alternativa B (Cloud):\n" +
          "• Beneficio anual = 55,000 (eliminación caídas) + 60,000 (escalabilidad clientes) + 22,000 (ahorro energía) + 30,000 (ahorro soporte) = S/ 167,000 / año\n" +
          "• Beneficios acumulados 5 años = 167,000 × 5 = S/ 835,000",
        result: "Beneficios 5 años: Alt. A = S/ 300,000 | Alt. B = S/ 835,000",
        meaning:
          "La alternativa Cloud genera S/ 535,000 más en beneficios acumulados que On-Premise (2.78 veces más), impulsada por la escalabilidad comercial en épocas pico y la eliminación de gastos de energía y soporte de servidores físicos."
      },
      {
        title: "Pregunta 5: Cálculo del TCO neto de cada alternativa",
        formula: "TCO neto = TCO bruto − Beneficios acumulados",
        calculation:
          "• Alternativa A (On-Premise): TCO neto A = 637,000 − 300,000 = +S/ 337,000\n" +
          "• Alternativa B (Cloud):      TCO neto B = 652,000 − 835,000 = −S/ 183,000",
        result: "TCO neto: Alt. A = +S/ 337,000 (costo neto) | Alt. B = −S/ 183,000 (ganancia neta)",
        meaning:
          "En esta fórmula, un TCO neto positivo significa que los costos superan a los beneficios (pérdida neta de S/ 337,000 en On-Premise), mientras que un TCO neto negativo indica que los beneficios superan a los costos, generando un superávit neto de S/ 183,000 en Cloud."
      },
      {
        title: "Pregunta 6: Cálculo del ROI de cada alternativa",
        formula: "ROI = [(Beneficios acumulados − TCO bruto) / TCO bruto] × 100",
        calculation:
          "• Alternativa A (On-Premise):\n" +
          "  ROI A = [(300,000 − 637,000) / 637,000] × 100 = (−337,000 / 637,000) × 100 = −52.90%\n\n" +
          "• Alternativa B (Cloud):\n" +
          "  ROI B = [(835,000 − 652,000) / 652,000] × 100 = (+183,000 / 652,000) × 100 = +28.07%",
        result: "ROI: Alt. A = −52.90% | Alt. B = +28.07%",
        meaning:
          "La alternativa On-Premise destruye más de la mitad de lo invertido (ROI = −52.90%: por cada sol gastado se pierden 52.9 céntimos). En contraste, Cloud se autofinancia y genera un retorno positivo de +28.07% sobre su TCO bruto."
      },
      {
        title: "Pregunta 7: Comparación integral y recomendación gerencial",
        formula: "Comparación multicriterio: TCO Bruto, Beneficios, TCO Neto, ROI y Desembolso Inicial",
        calculation:
          "Diferencia económica neta a favor de Cloud:\n" +
          "• Ventaja en beneficio neto = 183,000 − (−337,000) = S/ 520,000 a favor de la Alternativa B.\n" +
          "• Menor desembolso inicial = S/ 215,000 menos en el Año 0 (preserva liquidez).\n" +
          "• Diferencia en ROI = +28.07% vs −52.90% (brecha de 80.97 puntos porcentuales).",
        table: {
          headers: ["Indicador (5 años)", "Alt. A: On-Premise", "Alt. B: Cloud", "Ganador"],
          rows: [
            ["Inversión inicial (Año 0)", "S/ 267,000", "S/ 52,000", "Alternativa B (−80.5%)"],
            ["TCO Bruto", "S/ 637,000", "S/ 652,000", "Alternativa A (−S/ 15,000)"],
            ["Beneficios acumulados", "S/ 300,000", "S/ 835,000", "Alternativa B (+S/ 535,000)"],
            ["TCO Neto (Bruto − Ben)", "+S/ 337,000 (pérdida)", "−S/ 183,000 (ganancia)", "Alternativa B (+S/ 520,000)"],
            ["ROI sobre TCO Bruto", "−52.90%", "+28.07%", "Alternativa B (+80.97 pp)"]
          ]
        },
        result: "RECOMENDACIÓN: Seleccionar la Alternativa B (Migración a infraestructura Cloud)",
        meaning:
          "Aunque On-Premise tiene un TCO bruto S/ 15,000 menor, su ROI es fuertemente negativo (−52.90%) y genera un costo neto de S/ 337,000. La Alternativa B (Cloud) es ampliamente superior en creación de valor (+S/ 183,000 de ganancia neta, ROI +28.07%), protege la caja inicial y resuelve el escalamiento en picos académicos y el trabajo remoto."
      }
    ],
    meaningGlobal:
      "EduTech Perú S.A.C. debe elegir la Alternativa B (Cloud). Este caso demuestra por qué nunca debe decidirse solo por el menor TCO bruto: pagar S/ 15,000 adicionales en TCO bruto en Cloud desbloquea S/ 535,000 adicionales en beneficios, transformando una pérdida neta de S/ 337,000 (ROI −52.90%) en una ganancia neta de S/ 183,000 (ROI +28.07%), con un desembolso inicial 5 veces menor.",
    importantParts: [
      "Trampa clásica de TCO bruto: On-Premise parece más barato (S/ 637,000 vs S/ 652,000), pero al incorporar beneficios es desastroso (ROI −52.90%).",
      "Signo del TCO neto: Como la fórmula es TCO bruto − Beneficios, un número NEGATIVO (−S/ 183,000) es BUENO porque indica que los beneficios superan al costo total.",
      "Denominador del ROI: El enunciado exige usar el TCO bruto (NO el TCO neto ni solo la inversión inicial).",
      "No olvidar la renovación única de licencias de S/ 20,000 en el Año 3 de la Alternativa A."
    ]
  },
  {
    id: "caso-4",
    group: "Casos 1 al 8",
    sourceFile: "03_casos/01_casos_1_al_8/Caso 3 y 4.docx",
    numberLabel: "Caso 4",
    title: "Plataforma integrada de inventarios y pedidos — Distribuciones Nova S.A.C.",
    indicators: ["VAN", "PRI", "TIR"],
    verdict: "APROBAR — Cumple política (VAN > 0 y PRI ≤ 4 años)",
    verdictType: "positive",
    enunciado:
      "Distribuciones Nova S.A.C. comercializa soluciones tecnológicas a través de canales y cuenta con procesos separados para inventario, pedidos, seguimiento comercial y atención posventa. La falta de integración provoca duplicidad de registros, demoras en la confirmación de stock y pérdida de oportunidades comerciales.\n\n" +
      "La gerencia evalúa implementar una plataforma integrada de gestión de inventarios y pedidos. El proveedor ha presentado un costo total de implementación y la empresa ya estimó los flujos netos anuales que generará el proyecto mediante ahorros operativos y mayores márgenes por ventas recuperadas.\n\n" +
      "Dato obligatorio: Los flujos entregados son flujos netos de caja ya calculados. No deben calcularse ingresos, costos, depreciación ni impuestos; solo aplicar las fórmulas del VAN y del PRI.",
    dataTables: [
      {
        title: "Datos generales del proyecto",
        headers: ["Variable", "Información"],
        rows: [
          ["Inversión inicial (I₀)", "US$ 360,000"],
          ["Horizonte de evaluación", "5 años"],
          ["Tasa de descuento anual (k)", "11%"],
          ["Momento de la inversión", "Inicio del año 0"],
          ["Momento de cada flujo", "Final de cada año"],
          ["Política financiera (Pregunta 5)", "VAN > 0 y PRI máximo de 4 años"]
        ]
      },
      {
        title: "Flujos netos de caja proyectados",
        headers: ["Año", "Flujo neto de caja (FNC)"],
        rows: [
          ["1", "US$ 85,000"],
          ["2", "US$ 105,000"],
          ["3", "US$ 125,000"],
          ["4", "US$ 145,000"],
          ["5", "US$ 160,000"]
        ]
      }
    ],
    steps: [
      {
        title: "Pregunta 1: Cálculo del VAN utilizando una tasa de descuento del 11% anual",
        formula: "VAN = −I₀ + Σ [ FNC_t / (1 + 0.11)^t ]  para t = 1..5",
        calculation:
          "Descontamos cada flujo neto de caja a la tasa k = 11% (0.11):\n" +
          "• Año 1: (1.11)^1 = 1.110000  →  VP₁ = 85,000 / 1.110000 = US$ 76,576.58\n" +
          "• Año 2: (1.11)^2 = 1.232100  →  VP₂ = 105,000 / 1.232100 = US$ 85,220.36\n" +
          "• Año 3: (1.11)^3 = 1.367631  →  VP₃ = 125,000 / 1.367631 = US$ 91,398.92\n" +
          "• Año 4: (1.11)^4 = 1.518070  →  VP₄ = 145,000 / 1.518070 = US$ 95,515.99\n" +
          "• Año 5: (1.11)^5 = 1.685058  →  VP₅ = 160,000 / 1.685058 = US$ 94,952.21\n\n" +
          "Suma de Valores Presentes (VP₁ a VP₅):\n" +
          "   76,576.58 + 85,220.36 + 91,398.92 + 95,515.99 + 94,952.21 = US$ 443,664.06\n\n" +
          "Cálculo del VAN:\n" +
          "   VAN = 443,664.06 − 360,000.00 = +US$ 83,664.06\n\n" +
          "Referencia adicional: TIR = 18.90% anual (> 11%).",
        table: {
          headers: ["Año (t)", "Flujo Neto (FNC)", "Factor (1.11)^t", "Valor Presente (VP)"],
          rows: [
            ["0", "−US$ 360,000.00", "1.000000", "−US$ 360,000.00"],
            ["1", "US$ 85,000.00", "1.110000", "US$ 76,576.58"],
            ["2", "US$ 105,000.00", "1.232100", "US$ 85,220.36"],
            ["3", "US$ 125,000.00", "1.367631", "US$ 91,398.92"],
            ["4", "US$ 145,000.00", "1.518070", "US$ 95,515.99"],
            ["5", "US$ 160,000.00", "1.685058", "US$ 94,952.21"],
            ["Suma VP (Años 1–5)", "US$ 620,000.00", "—", "US$ 443,664.06"],
            ["VAN (al 11%)", "—", "—", "+US$ 83,664.06"]
          ]
        },
        result: "VAN (11%) = +US$ 83,664.06 (TIR = 18.90%)",
        meaning:
          "El valor presente de los flujos futuros (US$ 443,664.06) supera la inversión inicial (US$ 360,000) en US$ 83,664.06."
      },
      {
        title: "Cálculo paso a paso de la TIR (Tanteo + Interpolación)",
        formula: "0 = −360,000 + 85,000/(1+r)¹ + 105,000/(1+r)² + 125,000/(1+r)³ + 145,000/(1+r)⁴ + 160,000/(1+r)⁵  |  TIR ≈ k₁ + (k₂ − k₁) × [VAN₁ / (VAN₁ − VAN₂)]",
        calculation:
          "Como al 11% el VAN salió positivo (+US$ 83,664.06), subimos la tasa hasta encerrar el cero:\n\n" +
          "1) Prueba con k₁ = 18% (0.18):\n" +
          "   • VP₁ = 85,000 / 1.18¹ = 72,033.90  |  VP₂ = 105,000 / 1.18² = 75,409.37\n" +
          "   • VP₃ = 125,000 / 1.18³ = 76,078.86  |  VP₄ = 145,000 / 1.18⁴ = 74,789.39  |  VP₅ = 160,000 / 1.18⁵ = 69,937.47\n" +
          "   • Σ VP(18%) = US$ 368,248.98  →  VAN₁ = 368,248.98 − 360,000 = +US$ 8,248.98 (> 0)\n\n" +
          "2) Prueba con k₂ = 19% (0.19):\n" +
          "   • VP₁ = 85,000 / 1.19¹ = 71,428.57  |  VP₂ = 105,000 / 1.19² = 74,147.31\n" +
          "   • VP₃ = 125,000 / 1.19³ = 74,176.98  |  VP₄ = 145,000 / 1.19⁴ = 72,306.97  |  VP₅ = 160,000 / 1.19⁵ = 67,047.90\n" +
          "   • Σ VP(19%) = US$ 359,107.72  →  VAN₂ = 359,107.72 − 360,000 = −US$ 892.28 (< 0)\n\n" +
          "3) Interpolación lineal entre 18% y 19%:\n" +
          "   TIR ≈ 18% + (19% − 18%) × [8,248.98 / (8,248.98 − (−892.28))]\n" +
          "   TIR ≈ 18% + (8,248.98 / 9,141.26) = 18% + 0.90% = 18.90%\n\n" +
          "4) Exacto en Excel: =TIR(-360000; 85000; 105000; 125000; 145000; 160000) = 18.90%",
        result: "TIR = 18.90% anual > k = 11%",
        meaning: "La rentabilidad anual efectiva (18.90%) supera en +7.90 pp el costo de capital del 11%, confirmando la solidez del proyecto."
      },
      {
        title: "Pregunta 2: Interpretación del VAN y decisión de aceptar o rechazar",
        formula: "Regla de decisión del VAN: Si VAN > 0 → ACEPTAR; Si VAN < 0 → RECHAZAR",
        calculation:
          "• VAN = +US$ 83,664.06 > 0\n" +
          "• Índice de creación de valor relativo sobre la inversión: 83,664.06 / 360,000 = +23.24% de riqueza neta adicional en valor presente.\n" +
          "• Rentabilidad efectiva (TIR = 18.90%) supera el costo de capital (11%) en +7.90 puntos porcentuales.",
        result: "ACEPTAR el proyecto — Crea US$ 83,664.06 de valor económico neto",
        meaning:
          "La empresa debe aceptar el proyecto porque recupera los US$ 360,000 invertidos, paga el rendimiento mínimo exigido del 11% anual y además incrementa el valor de la compañía en US$ 83,664.06 expresados en dólares de hoy."
      },
      {
        title: "Pregunta 3: Cálculo del PRI simple e identificación del año de recuperación",
        formula: "PRI = Año anterior a recuperación + (Inversión pendiente / FNC del año de recuperación)",
        calculation:
          "Flujos acumulados nominales:\n" +
          "• Año 1: 85,000  (Saldo por recuperar: −275,000)\n" +
          "• Año 2: 85,000 + 105,000 = 190,000  (Saldo por recuperar: −170,000)\n" +
          "• Año 3: 190,000 + 125,000 = 315,000  (Saldo por recuperar: −45,000)\n" +
          "• Año 4: 315,000 + 145,000 = 460,000  (Saldo: +100,000 → ¡Recuperación en el Año 4!)\n" +
          "• Año 5: 460,000 + 160,000 = 620,000  (Saldo final: +260,000)\n\n" +
          "Cálculo exacto:\n" +
          "• Pendiente al cierre del Año 3 = 360,000 − 315,000 = US$ 45,000\n" +
          "• Fracción del Año 4 = 45,000 / 145,000 = 0.3103 años (≈ 0.31 años)\n" +
          "• PRI = 3 + 0.31 = 3.31 años (≈ 3 años y 3.7 meses, durante el primer tercio del Año 4).",
        table: {
          headers: ["Año", "Flujo Neto (FNC)", "FNC Acumulado", "Saldo por recuperar"],
          rows: [
            ["0", "−US$ 360,000", "US$ 0", "−US$ 360,000"],
            ["1", "US$ 85,000", "US$ 85,000", "−US$ 275,000"],
            ["2", "US$ 105,000", "US$ 190,000", "−US$ 170,000"],
            ["3", "US$ 125,000", "US$ 315,000", "−US$ 45,000"],
            ["4", "US$ 145,000", "US$ 460,000", "+US$ 100,000"],
            ["5", "US$ 160,000", "US$ 620,000", "+US$ 260,000"]
          ]
        },
        result: "PRI simple = 3.31 años (se recupera durante el Año 4, aprox. 3 años y 4 meses)",
        meaning:
          "La inversión inicial de US$ 360,000 se recupera en 3.31 años, dejando 1.69 años completos de flujos netos excedentes dentro del horizonte de 5 años."
      },
      {
        title: "Pregunta 4: Comparación de VAN y PRI — ¿Son coherentes?",
        formula: "Coherencia entre rentabilidad ajustada por tiempo (VAN) y velocidad de recuperación (PRI)",
        calculation:
          "• VAN = +US$ 83,664.06 → Señal favorable (crea valor al 11%).\n" +
          "• PRI = 3.31 años → Señal favorable (recupera en menos de 4 años dentro de un horizonte de 5 años).\n" +
          "• Ambos indicadores apuntan en la misma dirección: aprobar el proyecto.",
        result: "SÍ, son plenamente coherentes",
        meaning:
          "Ambos criterios coinciden en recomendar la inversión. El VAN confirma que el proyecto crea valor real descontado al 11%, y el PRI confirma que la exposición de liquidez termina relativamente pronto (3.31 años), sin contradicción entre rentabilidad y liquidez."
      },
      {
        title: "Pregunta 5: Evaluación frente a la política financiera (VAN > 0 y PRI ≤ 4 años)",
        formula: "Criterio 1: VAN > 0  Y  Criterio 2: PRI ≤ 4.00 años",
        calculation:
          "1. Criterio de rentabilidad: VAN = +US$ 83,664.06 > 0 → CUMPLE.\n" +
          "2. Criterio de recuperación: PRI = 3.31 años ≤ 4.00 años (margen de 0.69 años / ~8.3 meses por debajo del tope) → CUMPLE.",
        table: {
          headers: ["Criterio de política", "Umbral exigido", "Resultado del proyecto", "Estado"],
          rows: [
            ["VAN (al 11%)", "> US$ 0", "+US$ 83,664.06", "CUMPLE"],
            ["PRI simple", "≤ 4.00 años", "3.31 años", "CUMPLE"]
          ]
        },
        result: "CUMPLE AMBOS CRITERIOS — APROBAR el proyecto",
        meaning:
          "El proyecto satisface simultáneamente la exigencia de creación de valor y el límite máximo de recuperación de caja de Distribuciones Nova S.A.C., por lo que debe aprobarse."
      }
    ],
    meaningGlobal:
      "La plataforma integrada de gestión de inventarios y pedidos de Distribuciones Nova S.A.C. es financieramente sólida: alcanza un VAN de +US$ 83,664.06 al 11% (TIR = 18.90%) y un PRI simple de 3.31 años. Ambos indicadores son coherentes y cumplen con holgura la política financiera (VAN > 0 y PRI ≤ 4 años), por lo que se recomienda aprobar su implementación.",
    importantParts: [
      "Los flujos ya son Flujos Netos de Caja (FNC): no se deben restar costos adicionales ni calcular impuestos o depreciación.",
      "El PRI se interpola dividiendo el saldo pendiente al cierre del Año 3 (US$ 45,000) entre el flujo completo del Año 4 (US$ 145,000), nunca entre el flujo acumulado.",
      "Aunque el PRI es rápido (3.31 años), el VAN es el indicador decisivo porque incorpora la tasa del 11% y considera los flujos posteriores a la recuperación (especialmente el Año 5 de US$ 160,000)."
    ]
  },
  {
    id: "caso-5",
    group: "Casos 1 al 8",
    sourceFile: "03_casos/01_casos_1_al_8/Casos 5 y 6.docx",
    numberLabel: "Caso 5",
    title: "Nube Privada vs. Nube Pública Administrada — RetailAndes S.A.C.",
    indicators: ["TCO Bruto", "TCO Neto", "ROI"],
    verdict: "RECOMENDAR ALTERNATIVA B (Nube Pública)",
    verdictType: "compare",
    enunciado:
      "RetailAndes S.A.C. opera una plataforma de comercio electrónico que atiende ventas en Perú, Colombia y Ecuador. En campañas comerciales, la plataforma recibe picos de demanda y el equipo de TI requiere capacidad adicional, respaldo automatizado y monitoreo permanente. La gerencia evalúa dos alternativas Cloud para los próximos cinco años.\n\n" +
      "La Alternativa A consiste en contratar una nube privada administrada con capacidad reservada. La Alternativa B utiliza nube pública administrada con escalamiento automático. Los beneficios se expresan como ahorros operativos y margen adicional generado por mayor disponibilidad y capacidad.\n\n" +
      "Supuestos obligatorios: Horizonte = 5 años. Año 0 = desembolso inicial. Los costos y beneficios anuales permanecen constantes. En la Alternativa A se realiza una ampliación de capacidad una sola vez en el Año 3. No se consideran inflación, impuestos, depreciación, valor residual ni tasa de descuento.\n" +
      "Criterio de cálculo obligatorio: Para el ROI se utilizará el TCO bruto como denominador. Los beneficios no deben restarse antes de calcular el ROI.",
    dataTables: [
      {
        title: "Alternativa A: Nube privada administrada",
        headers: ["Concepto", "Tipo / Frecuencia", "Importe"],
        rows: [
          ["Implementación y configuración", "Inicial, Año 0", "US$ 105,000"],
          ["Equipamiento dedicado y conectividad", "Inicial, Año 0", "US$ 60,000"],
          ["Migración y pruebas", "Inicial, Año 0", "US$ 25,000"],
          ["Subtotal Inversión Inicial A", "Año 0", "US$ 190,000"],
          ["Servicio administrado y soporte", "Costo anual", "US$ 48,000"],
          ["Conectividad y seguridad", "Costo anual", "US$ 22,000"],
          ["Backup y recuperación", "Costo anual", "US$ 13,000"],
          ["Subtotal Costo Operativo Anual A", "Años 1 a 5", "US$ 83,000 / año"],
          ["Ampliación de capacidad", "Una vez, Año 3", "US$ 30,000"],
          ["Ahorro por menor indisponibilidad", "Beneficio anual", "US$ 62,000"],
          ["Margen por ventas recuperadas", "Beneficio anual", "US$ 55,000"],
          ["Ahorro en soporte interno", "Beneficio anual", "US$ 25,000"],
          ["Subtotal Beneficio Anual A", "Años 1 a 5", "US$ 142,000 / año"]
        ]
      },
      {
        title: "Alternativa B: Nube pública administrada",
        headers: ["Concepto", "Tipo / Frecuencia", "Importe"],
        rows: [
          ["Migración y modernización de aplicaciones", "Inicial, Año 0", "US$ 55,000"],
          ["Configuración de seguridad y gobierno", "Inicial, Año 0", "US$ 22,000"],
          ["Capacitación y pruebas", "Inicial, Año 0", "US$ 15,000"],
          ["Subtotal Inversión Inicial B", "Año 0", "US$ 92,000"],
          ["Consumo de cómputo y almacenamiento", "Costo anual", "US$ 68,000"],
          ["Seguridad, backup y monitoreo", "Costo anual", "US$ 31,000"],
          ["Servicio de gestión Cloud", "Costo anual", "US$ 20,000"],
          ["Subtotal Costo Operativo Anual B", "Años 1 a 5", "US$ 119,000 / año"],
          ["Ahorro por reducción de caídas", "Beneficio anual", "US$ 72,000"],
          ["Margen por escalabilidad en campañas", "Beneficio anual", "US$ 76,000"],
          ["Ahorro en soporte e infraestructura", "Beneficio anual", "US$ 30,000"],
          ["Subtotal Beneficio Anual B", "Años 1 a 5", "US$ 178,000 / año"]
        ]
      }
    ],
    steps: [
      {
        title: "Pregunta 1: Tabla de costos por año (Año 0 a Año 5) para cada alternativa",
        formula: "Costo Anual_t = Desembolso Inicial (t=0) + Costo Operativo Anual + Ampliación (t=3 en Alt. A)",
        calculation:
          "Alternativa A (Nube privada administrada):\n" +
          "• Año 0: 105,000 + 60,000 + 25,000 = US$ 190,000\n" +
          "• Años 1, 2, 4 y 5: 48,000 + 22,000 + 13,000 = US$ 83,000 / año\n" +
          "• Año 3: 83,000 + 30,000 (ampliación de capacidad) = US$ 113,000\n\n" +
          "Alternativa B (Nube pública administrada):\n" +
          "• Año 0: 55,000 + 22,000 + 15,000 = US$ 92,000\n" +
          "• Años 1 a 5: 68,000 + 31,000 + 20,000 = US$ 119,000 / año",
        table: {
          headers: ["Año", "Alt. A: Nube Privada", "Alt. B: Nube Pública", "Diferencia (B − A)"],
          rows: [
            ["Año 0", "US$ 190,000", "US$ 92,000", "−US$ 98,000"],
            ["Año 1", "US$ 83,000", "US$ 119,000", "+US$ 36,000"],
            ["Año 2", "US$ 83,000", "US$ 119,000", "+US$ 36,000"],
            ["Año 3", "US$ 113,000", "US$ 119,000", "+US$ 6,000"],
            ["Año 4", "US$ 83,000", "US$ 119,000", "+US$ 36,000"],
            ["Año 5", "US$ 83,000", "US$ 119,000", "+US$ 36,000"],
            ["TOTAL (TCO Bruto)", "US$ 635,000", "US$ 687,000", "+US$ 52,000"]
          ]
        },
        result: "Tabla de costos Año 0 a Año 5 completa para ambas alternativas",
        meaning:
          "La Nube Pública reduce en 51.6% el desembolso inicial (US$ 92,000 vs US$ 190,000) y evita el salto de inversión del Año 3, a cambio de un gasto operativo anual mayor."
      },
      {
        title: "Pregunta 2: Cálculo del TCO bruto a cinco años de cada alternativa",
        formula: "TCO Bruto = Inversión Inicial + Σ Costos Operativos (5 años) + Costos Extraordinarios",
        calculation:
          "• Alternativa A (Nube privada): 190,000 + (83,000 × 5) + 30,000 = 190,000 + 415,000 + 30,000 = US$ 635,000\n" +
          "• Alternativa B (Nube pública): 92,000 + (119,000 × 5) = 92,000 + 595,000 = US$ 687,000",
        result: "TCO Bruto: Alt. A = US$ 635,000 | Alt. B = US$ 687,000",
        meaning:
          "En términos de costo bruto total, la Nube Pública cuesta US$ 52,000 más (+8.19%) a lo largo de los 5 años."
      },
      {
        title: "Pregunta 3: Cálculo de los beneficios acumulados a cinco años de cada alternativa",
        formula: "Beneficios Acumulados = Beneficio Anual × 5 años",
        calculation:
          "• Alternativa A (Nube privada):\n" +
          "  Beneficio anual = 62,000 + 55,000 + 25,000 = US$ 142,000 / año\n" +
          "  Beneficios 5 años = 142,000 × 5 = US$ 710,000\n\n" +
          "• Alternativa B (Nube pública):\n" +
          "  Beneficio anual = 72,000 + 76,000 + 30,000 = US$ 178,000 / año\n" +
          "  Beneficios 5 años = 178,000 × 5 = US$ 890,000",
        result: "Beneficios 5 años: Alt. A = US$ 710,000 | Alt. B = US$ 890,000",
        meaning:
          "La Nube Pública genera US$ 180,000 adicionales en beneficios frente a la Nube Privada (+25.35%), gracias al autoescalamiento que captura más ventas durante picos de campañas comerciales."
      },
      {
        title: "Pregunta 4: Cálculo del TCO neto de cada alternativa",
        formula: "TCO neto = TCO bruto − Beneficios acumulados",
        calculation:
          "• Alternativa A (Nube privada): TCO neto A = 635,000 − 710,000 = −US$ 75,000\n" +
          "• Alternativa B (Nube pública): TCO neto B = 687,000 − 890,000 = −US$ 203,000",
        result: "TCO neto: Alt. A = −US$ 75,000 | Alt. B = −US$ 203,000",
        meaning:
          "Ambas alternativas son rentables (TCO neto negativo = ganancia neta), pero la Alternativa B genera una ganancia neta de US$ 203,000 frente a solo US$ 75,000 de la Alternativa A (+US$ 128,000 de ventaja neta)."
      },
      {
        title: "Pregunta 5: Cálculo del ROI de cada alternativa",
        formula: "ROI = [(Beneficios acumulados − TCO bruto) / TCO bruto] × 100",
        calculation:
          "• Alternativa A (Nube privada):\n" +
          "  ROI A = [(710,000 − 635,000) / 635,000] × 100 = (75,000 / 635,000) × 100 = 11.81%\n\n" +
          "• Alternativa B (Nube pública):\n" +
          "  ROI B = [(890,000 − 687,000) / 687,000] × 100 = (203,000 / 687,000) × 100 = 29.55%",
        result: "ROI: Alt. A = 11.81% | Alt. B = 29.55%",
        meaning:
          "La Nube Pública ofrece una rentabilidad 2.5 veces superior a la Nube Privada (29.55% vs 11.81%) sobre su respectivo TCO bruto."
      },
      {
        title: "Pregunta 6: Comparación integral y recomendación",
        formula: "Evaluación conjunta de TCO bruto, TCO neto, ROI y ajuste operativo para e-commerce",
        calculation:
          "Análisis incremental (B frente a A):\n" +
          "• Costo bruto adicional de B: +US$ 52,000\n" +
          "• Beneficio adicional de B: +US$ 180,000\n" +
          "• Ganancia neta incremental de elegir B: 180,000 − 52,000 = +US$ 128,000 (retorno incremental del 246% sobre el gasto extra).\n" +
          "• Ahorro de caja en Año 0: US$ 98,000 menos de desembolso inicial.",
        table: {
          headers: ["Indicador (5 años)", "Alt. A: Nube Privada", "Alt. B: Nube Pública", "Ganador"],
          rows: [
            ["Inversión inicial (Año 0)", "US$ 190,000", "US$ 92,000", "Alternativa B (−US$ 98,000)"],
            ["TCO Bruto", "US$ 635,000", "US$ 687,000", "Alternativa A (−US$ 52,000)"],
            ["Beneficios acumulados", "US$ 710,000", "US$ 890,000", "Alternativa B (+US$ 180,000)"],
            ["TCO Neto (Bruto − Ben)", "−US$ 75,000 (ganancia)", "−US$ 203,000 (ganancia)", "Alternativa B (+US$ 128,000)"],
            ["ROI sobre TCO Bruto", "11.81%", "29.55%", "Alternativa B (+17.74 pp)"]
          ]
        },
        result: "RECOMENDACIÓN: Elegir la Alternativa B (Nube pública administrada)",
        meaning:
          "Aunque ambas alternativas son positivas, la Alternativa B domina en generación de valor neto (+US$ 128,000 adicionales), ROI (29.55% vs 11.81%), menor inversión inicial y capacidad elástica automática para absorber picos de campañas en Perú, Colombia y Ecuador."
      }
    ],
    meaningGlobal:
      "RetailAndes S.A.C. debe optar por la Alternativa B (Nube pública administrada). A pesar de presentar un TCO bruto US$ 52,000 más alto, su escalabilidad automática aporta US$ 180,000 adicionales en beneficios, llevando la ganancia neta de US$ 75,000 a US$ 203,000 (TCO neto de −US$ 203,000) y elevando el ROI de 11.81% a 29.55%, con menos de la mitad de inversión inicial.",
    importantParts: [
      "Ambas alternativas son rentables (a diferencia del Caso 3 donde A perdía dinero), por lo que la decisión es de optimización de valor y eficiencia de capital.",
      "Cada dólar extra de TCO bruto invertido en la Nube Pública (US$ 52,000 adicionales) genera US$ 3.46 en beneficios adicionales (US$ 180,000).",
      "No olvidar la ampliación de capacidad de US$ 30,000 en el Año 3 de la Alternativa A.",
      "Un TCO neto más negativo (−US$ 203,000 vs −US$ 75,000) representa mayor utilidad neta acumulada."
    ]
  },
  {
    id: "caso-6",
    group: "Casos 1 al 8",
    sourceFile: "03_casos/01_casos_1_al_8/Casos 5 y 6.docx",
    numberLabel: "Caso 6",
    title: "Migración Cloud de Alta Disponibilidad — Clínica Salud Integral S.A.C.",
    indicators: ["VAN", "PRI", "TIR"],
    verdict: "APROBAR — Cumple política (VAN > 0 y PRI ≤ 4 años)",
    verdictType: "positive",
    enunciado:
      "Clínica Salud Integral S.A.C. gestiona citas, resultados de laboratorio, atención ambulatoria y telemedicina mediante aplicaciones alojadas en servidores locales. El crecimiento de pacientes y el uso de atención remota han generado problemas de disponibilidad, lentitud en horarios críticos y mayores costos de soporte.\n\n" +
      "La gerencia evalúa migrar las aplicaciones a una arquitectura Cloud con alta disponibilidad, respaldo automatizado y recuperación ante desastres. El área financiera ya estimó los flujos netos de caja que produciría el proyecto durante cinco años.\n\n" +
      "Dato clave obligatorio: Los importes anuales son flujos netos de caja ya calculados. No deben calcularse ingresos, costos, depreciación ni impuestos; solo aplicar las fórmulas del VAN y del PRI.",
    dataTables: [
      {
        title: "Datos del proyecto",
        headers: ["Variable", "Información"],
        rows: [
          ["Inversión inicial (I₀)", "US$ 410,000"],
          ["Horizonte", "5 años"],
          ["Tasa de descuento (k)", "12% anual"],
          ["Momento de la inversión", "Inicio del año 0"],
          ["Momento de los flujos", "Final de cada año"],
          ["PRI máximo permitido por política", "4 años"]
        ]
      },
      {
        title: "Flujos netos proyectados",
        headers: ["Año", "Flujo neto de caja (FNC)"],
        rows: [
          ["1", "US$ 95,000"],
          ["2", "US$ 120,000"],
          ["3", "US$ 145,000"],
          ["4", "US$ 165,000"],
          ["5", "US$ 185,000"]
        ]
      }
    ],
    steps: [
      {
        title: "Pregunta 1: Cálculo del VAN utilizando una tasa de descuento del 12% anual",
        formula: "VAN = −I₀ + Σ [ FNC_t / (1 + 0.12)^t ]  para t = 1..5",
        calculation:
          "Descontamos cada flujo neto de caja a la tasa k = 12% (0.12):\n" +
          "• Año 1: (1.12)^1 = 1.120000  →  VP₁ = 95,000 / 1.120000 = US$ 84,821.43\n" +
          "• Año 2: (1.12)^2 = 1.254400  →  VP₂ = 120,000 / 1.254400 = US$ 95,663.27\n" +
          "• Año 3: (1.12)^3 = 1.404928  →  VP₃ = 145,000 / 1.404928 = US$ 103,208.14\n" +
          "• Año 4: (1.12)^4 = 1.573519  →  VP₄ = 165,000 / 1.573519 = US$ 104,860.48\n" +
          "• Año 5: (1.12)^5 = 1.762342  →  VP₅ = 185,000 / 1.762342 = US$ 104,973.97\n\n" +
          "Suma de Valores Presentes (VP₁ a VP₅):\n" +
          "   84,821.43 + 95,663.27 + 103,208.14 + 104,860.48 + 104,973.97 = US$ 493,527.28\n\n" +
          "Cálculo del VAN:\n" +
          "   VAN = 493,527.28 − 410,000.00 = +US$ 83,527.28\n\n" +
          "Referencia adicional: TIR = 19.04% anual (> 12%).",
        table: {
          headers: ["Año (t)", "Flujo Neto (FNC)", "Factor (1.12)^t", "Valor Presente (VP)"],
          rows: [
            ["0", "−US$ 410,000.00", "1.000000", "−US$ 410,000.00"],
            ["1", "US$ 95,000.00", "1.120000", "US$ 84,821.43"],
            ["2", "US$ 120,000.00", "1.254400", "US$ 95,663.27"],
            ["3", "US$ 145,000.00", "1.404928", "US$ 103,208.14"],
            ["4", "US$ 165,000.00", "1.573519", "US$ 104,860.48"],
            ["5", "US$ 185,000.00", "1.762342", "US$ 104,973.97"],
            ["Suma VP (Años 1–5)", "US$ 710,000.00", "—", "US$ 493,527.28"],
            ["VAN (al 12%)", "—", "—", "+US$ 83,527.28"]
          ]
        },
        result: "VAN (12%) = +US$ 83,527.28 (TIR = 19.04%)",
        meaning:
          "El proyecto genera US$ 493,527.28 en valor presente frente a una inversión inicial de US$ 410,000."
      },
      {
        title: "Cálculo paso a paso de la TIR (Tanteo + Interpolación)",
        formula: "0 = −410,000 + 95,000/(1+r)¹ + 120,000/(1+r)² + 145,000/(1+r)³ + 165,000/(1+r)⁴ + 185,000/(1+r)⁵  |  TIR ≈ k₁ + (k₂ − k₁) × [VAN₁ / (VAN₁ − VAN₂)]",
        calculation:
          "Como al 12% el VAN fue positivo (+US$ 83,527.28), probamos tasas mayores hasta cambiar de signo:\n\n" +
          "1) Prueba con k₁ = 19% (0.19):\n" +
          "   • VP₁ = 95,000 / 1.19¹ = 79,831.93  |  VP₂ = 120,000 / 1.19² = 84,739.78\n" +
          "   • VP₃ = 145,000 / 1.19³ = 86,045.29  |  VP₄ = 165,000 / 1.19⁴ = 82,280.34  |  VP₅ = 185,000 / 1.19⁵ = 77,524.13\n" +
          "   • Σ VP(19%) = US$ 410,421.48  →  VAN₁ = 410,421.48 − 410,000 = +US$ 421.48 (> 0)\n\n" +
          "2) Prueba con k₂ = 20% (0.20):\n" +
          "   • VP₁ = 95,000 / 1.20¹ = 79,166.67  |  VP₂ = 120,000 / 1.20² = 83,333.33\n" +
          "   • VP₃ = 145,000 / 1.20³ = 83,912.04  |  VP₄ = 165,000 / 1.20⁴ = 79,571.76  |  VP₅ = 185,000 / 1.20⁵ = 74,347.35\n" +
          "   • Σ VP(20%) = US$ 400,331.15  →  VAN₂ = 400,331.15 − 410,000 = −US$ 9,668.85 (< 0)\n\n" +
          "3) Interpolación lineal entre 19% y 20%:\n" +
          "   TIR ≈ 19% + (20% − 19%) × [421.48 / (421.48 − (−9,668.85))]\n" +
          "   TIR ≈ 19% + (421.48 / 10,090.33) = 19% + 0.04% = 19.04%\n\n" +
          "4) Exacto en Excel: =TIR(-410000; 95000; 120000; 145000; 165000; 185000) = 19.04%",
        result: "TIR = 19.04% anual > k = 12%",
        meaning: "La rentabilidad efectiva de 19.04% excede el costo de capital (12%) en +7.04 puntos porcentuales."
      },
      {
        title: "Pregunta 2: Interpretación del VAN — ¿Crea o destruye valor?",
        formula: "VAN > 0 → Crea valor económico neto",
        calculation:
          "• VAN = +US$ 83,527.28 > 0\n" +
          "• Rentabilidad efectiva (TIR = 19.04%) excede el costo de oportunidad (12%) en +7.04 puntos porcentuales.\n" +
          "• Valor creado por dólar invertido: 83,527.28 / 410,000 = +20.37% de excedente en valor presente.",
        result: "CREA VALOR (+US$ 83,527.28 en dinero de hoy)",
        meaning:
          "La migración cloud de alta disponibilidad crea valor para la clínica: cubre la inversión, remunera el capital al 12% anual y genera un excedente neto de US$ 83,527.28 a valor presente, además de proteger la continuidad asistencial."
      },
      {
        title: "Pregunta 3: Cálculo del PRI simple y momento aproximado de recuperación",
        formula: "PRI = Año anterior + (Inversión pendiente / FNC del año de recuperación)",
        calculation:
          "Acumulación de flujos netos:\n" +
          "• Año 1: 95,000  (Saldo: −315,000)\n" +
          "• Año 2: 95,000 + 120,000 = 215,000  (Saldo: −195,000)\n" +
          "• Año 3: 215,000 + 145,000 = 360,000  (Saldo: −50,000)\n" +
          "• Año 4: 360,000 + 165,000 = 525,000  (Saldo: +115,000 → ¡Recuperación en Año 4!)\n" +
          "• Año 5: 525,000 + 185,000 = 710,000  (Saldo final: +300,000)\n\n" +
          "Cálculo exacto:\n" +
          "• Saldo pendiente al final del Año 3 = 410,000 − 360,000 = US$ 50,000\n" +
          "• Fracción del Año 4 = 50,000 / 165,000 = 0.3030 años (≈ 0.30 años)\n" +
          "• PRI = 3 + 0.30 = 3.30 años (aproximadamente 3 años y 3.6 meses).",
        table: {
          headers: ["Año", "Flujo Neto (FNC)", "FNC Acumulado", "Saldo por recuperar"],
          rows: [
            ["0", "−US$ 410,000", "US$ 0", "−US$ 410,000"],
            ["1", "US$ 95,000", "US$ 95,000", "−US$ 315,000"],
            ["2", "US$ 120,000", "US$ 215,000", "−US$ 195,000"],
            ["3", "US$ 145,000", "US$ 360,000", "−US$ 50,000"],
            ["4", "US$ 165,000", "US$ 525,000", "+US$ 115,000"],
            ["5", "US$ 185,000", "US$ 710,000", "+US$ 300,000"]
          ]
        },
        result: "PRI simple = 3.30 años (≈ 3 años y 3.6 meses)",
        meaning:
          "La clínica recupera los US$ 410,000 invertidos durante el cuarto mes del cuarto año de operación, quedando casi 1.70 años de generación neta de caja libre."
      },
      {
        title: "Pregunta 4: Comparación de la decisión obtenida mediante VAN y PRI",
        formula: "Consistencia entre criterio de valor (VAN) y criterio de liquidez (PRI)",
        calculation:
          "• VAN = +US$ 83,527.28 → Recomienda aprobar (crea valor al 12%).\n" +
          "• PRI = 3.30 años → Recomienda aprobar (recuperación rápida dentro del horizonte de 5 años y por debajo del tope de 4 años).\n" +
          "• No existe conflicto entre ambos indicadores.",
        result: "Decisiones totalmente convergentes: ambos recomiendan APROBAR",
        meaning:
          "Tanto el enfoque de creación de valor (VAN) como el enfoque de recuperación del capital (PRI) validan la conveniencia de ejecutar la migración a arquitectura cloud."
      },
      {
        title: "Pregunta 5: Evaluación frente a la política (VAN positivo y PRI máximo de 4 años)",
        formula: "Aprobar si y solo si: VAN > 0  Y  PRI ≤ 4.00 años",
        calculation:
          "• Regla 1 (VAN > 0): +US$ 83,527.28 > 0 → CUMPLE.\n" +
          "• Regla 2 (PRI ≤ 4 años): 3.30 años ≤ 4.00 años (holgura de 0.70 años / ~8.4 meses) → CUMPLE.",
        table: {
          headers: ["Criterio de política", "Requisito", "Resultado obtenido", "Evaluación"],
          rows: [
            ["VAN (al 12%)", "> US$ 0", "+US$ 83,527.28", "CUMPLE"],
            ["PRI simple", "≤ 4.00 años", "3.30 años", "CUMPLE"]
          ]
        },
        result: "DEBE APROBARSE — Cumple ambos criterios de la política financiera",
        meaning:
          "El proyecto cumple los dos filtros financieros de Clínica Salud Integral S.A.C. y además reduce riesgos críticos de continuidad en citas, laboratorio y telemedicina."
      }
    ],
    meaningGlobal:
      "La migración a una arquitectura Cloud de alta disponibilidad en Clínica Salud Integral S.A.C. debe aprobarse: genera un VAN positivo de +US$ 83,527.28 al 12% (TIR = 19.04%) y recupera la inversión en 3.30 años, cumpliendo con holgura ambos criterios de política (VAN > 0 y PRI ≤ 4 años) mientras garantiza la continuidad de servicios médicos críticos.",
    importantParts: [
      "Los factores de descuento al 12% son idénticos a los del Caso 1: 1.12, 1.2544, 1.404928, 1.573519 y 1.762342.",
      "Verifica la suma exacta de valores presentes: US$ 493,527.28 − US$ 410,000 = +US$ 83,527.28 (cuidado con redondear demasiado los factores intermedios).",
      "En el PRI, 50,000 / 165,000 = 0.3030 → 3.30 años (aprox. 3 años y 3.6 meses), claramente por debajo del límite de 4 años."
    ]
  },
  {
    id: "caso-7",
    group: "Casos 1 al 8",
    sourceFile: "03_casos/01_casos_1_al_8/Casos 7 y 8.docx",
    numberLabel: "Caso 7",
    title: "Asistente de IA para atención al cliente — ConectaRetail S.A.C.",
    indicators: ["TCO Bruto", "TCO Neto", "ROI"],
    verdict: "RECOMENDAR ALTERNATIVA B (IA como servicio)",
    verdictType: "compare",
    enunciado:
      "ConectaRetail S.A.C. atiende consultas sobre pedidos, garantías, disponibilidad y devoluciones por correo, chat y teléfono. El volumen de contactos creció, el tiempo promedio de respuesta supera las seis horas y parte del equipo dedica tiempo a preguntas repetitivas. La gerencia evalúa implementar un asistente de inteligencia artificial que responda consultas frecuentes, resuma conversaciones y derive los casos complejos a un agente humano.\n\n" +
      "Se comparan dos alternativas para cinco años: desarrollar una solución propia de IA integrada a los sistemas internos (Alternativa A), o contratar una plataforma de IA como servicio con pago anual (Alternativa B). Los beneficios representan ahorro de horas operativas, reducción de contactos repetitivos y disminución de ventas perdidas por demora en la respuesta.\n\n" +
      "Supuestos obligatorios: Horizonte = 5 años. Año 0 = desembolso inicial. Los costos y beneficios anuales se mantienen constantes. La Alternativa A requiere un reentrenamiento extraordinario del modelo en el Año 3. No se consideran inflación, impuestos, depreciación, valor residual ni tasa de descuento.\n" +
      "Criterio de cálculo obligatorio: Para el ROI se utilizará el TCO bruto como denominador. Los beneficios no deben restarse antes de calcular el ROI.",
    dataTables: [
      {
        title: "Alternativa A: Desarrollo propio de IA",
        headers: ["Concepto", "Tipo / Frecuencia", "Importe"],
        rows: [
          ["Diseño, desarrollo e integración", "Inicial, Año 0", "US$ 135,000"],
          ["Preparación y etiquetado de datos", "Inicial, Año 0", "US$ 58,000"],
          ["Infraestructura y seguridad inicial", "Inicial, Año 0", "US$ 35,000"],
          ["Capacitación y gestión del cambio", "Inicial, Año 0", "US$ 20,000"],
          ["Subtotal Inversión Inicial A", "Año 0", "US$ 248,000"],
          ["Equipo técnico y soporte del modelo", "Costo anual", "US$ 62,000"],
          ["Consumo de infraestructura de IA", "Costo anual", "US$ 28,000"],
          ["Monitoreo, seguridad y calidad", "Costo anual", "US$ 16,000"],
          ["Subtotal Costo Operativo Anual A", "Años 1 a 5", "US$ 106,000 / año"],
          ["Reentrenamiento mayor del modelo", "Una vez, Año 3", "US$ 38,000"],
          ["Ahorro de horas de atención", "Beneficio anual", "US$ 95,000"],
          ["Ventas recuperadas por respuesta rápida", "Beneficio anual", "US$ 70,000"],
          ["Reducción de reprocesos y errores", "Beneficio anual", "US$ 25,000"],
          ["Subtotal Beneficio Anual A", "Años 1 a 5", "US$ 190,000 / año"]
        ]
      },
      {
        title: "Alternativa B: IA como servicio (AIaaS)",
        headers: ["Concepto", "Tipo / Frecuencia", "Importe"],
        rows: [
          ["Configuración e integración", "Inicial, Año 0", "US$ 42,000"],
          ["Preparación de base de conocimiento", "Inicial, Año 0", "US$ 21,000"],
          ["Capacitación y pruebas", "Inicial, Año 0", "US$ 13,000"],
          ["Subtotal Inversión Inicial B", "Año 0", "US$ 76,000"],
          ["Licenciamiento y consumo de IA", "Costo anual", "US$ 83,000"],
          ["Integraciones y conectores", "Costo anual", "US$ 21,000"],
          ["Soporte, monitoreo y gobierno", "Costo anual", "US$ 33,000"],
          ["Subtotal Costo Operativo Anual B", "Años 1 a 5", "US$ 137,000 / año"],
          ["Ahorro de horas de atención", "Beneficio anual", "US$ 110,000"],
          ["Ventas recuperadas por disponibilidad 24/7", "Beneficio anual", "US$ 85,000"],
          ["Reducción de reprocesos y errores", "Beneficio anual", "US$ 30,000"],
          ["Subtotal Beneficio Anual B", "Años 1 a 5", "US$ 225,000 / año"]
        ]
      }
    ],
    steps: [
      {
        title: "Pregunta 1: Tabla de costos por año (Año 0 a Año 5) para cada alternativa",
        formula: "Costo Anual_t = Inversión Inicial (t=0) + Costo Operativo Anual + Reentrenamiento (t=3 en Alt. A)",
        calculation:
          "Alternativa A (Desarrollo propio de IA):\n" +
          "• Año 0: 135,000 + 58,000 + 35,000 + 20,000 = US$ 248,000\n" +
          "• Años 1, 2, 4 y 5: 62,000 + 28,000 + 16,000 = US$ 106,000 / año\n" +
          "• Año 3: 106,000 + 38,000 (reentrenamiento mayor del modelo) = US$ 144,000\n\n" +
          "Alternativa B (IA como servicio):\n" +
          "• Año 0: 42,000 + 21,000 + 13,000 = US$ 76,000\n" +
          "• Años 1 a 5: 83,000 + 21,000 + 33,000 = US$ 137,000 / año",
        table: {
          headers: ["Año", "Alt. A: Desarrollo Propio", "Alt. B: IA como Servicio", "Diferencia (B − A)"],
          rows: [
            ["Año 0", "US$ 248,000", "US$ 76,000", "−US$ 172,000"],
            ["Año 1", "US$ 106,000", "US$ 137,000", "+US$ 31,000"],
            ["Año 2", "US$ 106,000", "US$ 137,000", "+US$ 31,000"],
            ["Año 3", "US$ 144,000", "US$ 137,000", "−US$ 7,000"],
            ["Año 4", "US$ 106,000", "US$ 137,000", "+US$ 31,000"],
            ["Año 5", "US$ 106,000", "US$ 137,000", "+US$ 31,000"],
            ["TOTAL (TCO Bruto)", "US$ 816,000", "US$ 761,000", "−US$ 55,000"]
          ]
        },
        result: "Tabla de costos Año 0 a Año 5 completa para ambas alternativas",
        meaning:
          "El desarrollo propio exige un fuerte desembolso inicial (US$ 248,000) y un gasto extraordinario en el Año 3 (US$ 38,000), mientras que IA como servicio reduce la inversión inicial en 69.4% y mantiene costos estables."
      },
      {
        title: "Pregunta 2: Cálculo del TCO bruto a cinco años de cada alternativa",
        formula: "TCO Bruto = Inversión Inicial + (Costo Operativo Anual × 5) + Costo Extraordinario",
        calculation:
          "• Alternativa A (Desarrollo propio): 248,000 + (106,000 × 5) + 38,000 = 248,000 + 530,000 + 38,000 = US$ 816,000\n" +
          "• Alternativa B (IA como servicio):  76,000 + (137,000 × 5) = 76,000 + 685,000 = US$ 761,000",
        result: "TCO Bruto: Alt. A = US$ 816,000 | Alt. B = US$ 761,000",
        meaning:
          "A diferencia de los Casos 3 y 5, aquí la alternativa como servicio (B) es incluso MÁS BARATA en TCO bruto, ahorrando US$ 55,000 en 5 años frente al desarrollo propio."
      },
      {
        title: "Pregunta 3: Cálculo de los beneficios acumulados a cinco años",
        formula: "Beneficios Acumulados = Beneficio Anual × 5 años",
        calculation:
          "• Alternativa A (Desarrollo propio):\n" +
          "  Beneficio anual = 95,000 + 70,000 + 25,000 = US$ 190,000 / año\n" +
          "  Beneficios 5 años = 190,000 × 5 = US$ 950,000\n\n" +
          "• Alternativa B (IA como servicio):\n" +
          "  Beneficio anual = 110,000 + 85,000 + 30,000 = US$ 225,000 / año\n" +
          "  Beneficios 5 años = 225,000 × 5 = US$ 1,125,000",
        result: "Beneficios 5 años: Alt. A = US$ 950,000 | Alt. B = US$ 1,125,000",
        meaning:
          "IA como servicio genera US$ 175,000 adicionales en beneficios acumulados (+18.42%), impulsada por la disponibilidad 24/7 y mayor madurez del asistente."
      },
      {
        title: "Pregunta 4: Cálculo del TCO neto de cada alternativa",
        formula: "TCO neto = TCO bruto − Beneficios acumulados",
        calculation:
          "• Alternativa A (Desarrollo propio): TCO neto A = 816,000 − 950,000 = −US$ 134,000\n" +
          "• Alternativa B (IA como servicio):  TCO neto B = 761,000 − 1,125,000 = −US$ 364,000",
        result: "TCO neto: Alt. A = −US$ 134,000 | Alt. B = −US$ 364,000",
        meaning:
          "La Alternativa B genera una ganancia neta de US$ 364,000 frente a US$ 134,000 de la Alternativa A: una ventaja neta de US$ 230,000 (US$ 55,000 de ahorro en TCO + US$ 175,000 de mayores beneficios)."
      },
      {
        title: "Pregunta 5: Cálculo del ROI de cada alternativa",
        formula: "ROI = [(Beneficios acumulados − TCO bruto) / TCO bruto] × 100",
        calculation:
          "• Alternativa A (Desarrollo propio):\n" +
          "  ROI A = [(950,000 − 816,000) / 816,000] × 100 = (134,000 / 816,000) × 100 = 16.42%\n\n" +
          "• Alternativa B (IA como servicio):\n" +
          "  ROI B = [(1,125,000 − 761,000) / 761,000] × 100 = (364,000 / 761,000) × 100 = 47.83%",
        result: "ROI: Alt. A = 16.42% | Alt. B = 47.83%",
        meaning:
          "IA como servicio prácticamente TRIPLICA la rentabilidad del desarrollo propio (47.83% vs 16.42%, casi 2.91 veces más retorno por dólar invertido)."
      },
      {
        title: "Pregunta 6: Comparación integral y recomendación financiera y operativa",
        formula: "Dominancia total (Financiera + Operativa)",
        calculation:
          "Sustento financiero:\n" +
          "• Menor desembolso inicial: US$ 76,000 vs US$ 248,000 (−US$ 172,000).\n" +
          "• Menor TCO bruto: US$ 761,000 vs US$ 816,000 (−US$ 55,000).\n" +
          "• Mayor ganancia neta: US$ 364,000 vs US$ 134,000 (+US$ 230,000).\n" +
          "• Mayor ROI: 47.83% vs 16.42% (+31.41 pp).\n\n" +
          "Sustento operativo:\n" +
          "• Despliegue mucho más rápido para reducir de inmediato el tiempo de respuesta (> 6 horas).\n" +
          "• Evita la dependencia de talento escaso en IA y el riesgo de obsolescencia o sobrecostos por reentrenamientos mayores.\n" +
          "• Requiere gestionar gobierno de datos, privacidad y SLA con el proveedor.",
        table: {
          headers: ["Indicador (5 años)", "Alt. A: Desarrollo Propio", "Alt. B: IA como Servicio", "Ganador"],
          rows: [
            ["Inversión inicial (Año 0)", "US$ 248,000", "US$ 76,000", "Alternativa B (−US$ 172,000)"],
            ["TCO Bruto", "US$ 816,000", "US$ 761,000", "Alternativa B (−US$ 55,000)"],
            ["Beneficios acumulados", "US$ 950,000", "US$ 1,125,000", "Alternativa B (+US$ 175,000)"],
            ["TCO Neto (Bruto − Ben)", "−US$ 134,000 (ganancia)", "−US$ 364,000 (ganancia)", "Alternativa B (+US$ 230,000)"],
            ["ROI sobre TCO Bruto", "16.42%", "47.83%", "Alternativa B (+31.41 pp)"]
          ]
        },
        result: "RECOMENDACIÓN: Contratar la Alternativa B (IA como servicio)",
        meaning:
          "La Alternativa B presenta dominancia absoluta: gana en todos los indicadores financieros (inversión inicial, TCO bruto, beneficios, TCO neto y ROI) y además ofrece menor riesgo técnico y salida más rápida al mercado."
      }
    ],
    meaningGlobal:
      "ConectaRetail S.A.C. debe seleccionar la Alternativa B (IA como servicio), que domina en todos los frentes: cuesta US$ 55,000 menos en TCO bruto, exige US$ 172,000 menos en el Año 0, genera US$ 175,000 más en beneficios, entrega US$ 230,000 adicionales de utilidad neta (TCO neto de −US$ 364,000) y casi triplica el ROI (47.83% vs 16.42%). Operativamente reduce riesgos de desarrollo y acelera la mejora del servicio al cliente.",
    importantParts: [
      "Dominancia estricta: A diferencia de los Casos 3 y 5, aquí la Alternativa B gana INCLUSO en TCO bruto (US$ 761,000 vs US$ 816,000).",
      "Comprobación rápida de ventaja neta: Ahorro en TCO bruto (US$ 55,000) + Beneficio adicional (US$ 175,000) = US$ 230,000 de diferencia exacta entre los TCO netos (−364,000 vs −134,000).",
      "No omitir el reentrenamiento mayor del modelo en el Año 3 (US$ 38,000) de la Alternativa A.",
      "En recomendaciones de IA como servicio, siempre mencionar riesgos operativos a mitigar: gobierno de datos, privacidad de clientes y dependencia del proveedor (vendor lock-in)."
    ]
  },
  {
    id: "caso-8",
    group: "Casos 1 al 8",
    sourceFile: "03_casos/01_casos_1_al_8/Casos 7 y 8.docx",
    numberLabel: "Caso 8",
    title: "IA predictiva para planificación de inventarios — TecnoDistribución Andina S.A.C.",
    indicators: ["VAN", "PRI", "TIR"],
    verdict: "APROBAR — Cumple política (VAN > 0 y PRI ≤ 4 años)",
    verdictType: "positive",
    enunciado:
      "TecnoDistribución Andina S.A.C. maneja más de 4,000 referencias de hardware, accesorios y soluciones empresariales. La planificación se realiza con hojas de cálculo y criterios manuales, lo que genera exceso de inventario en productos de baja rotación y quiebres de stock en referencias de alta demanda.\n\n" +
      "La gerencia evalúa implementar una solución de inteligencia artificial que pronostique la demanda, recomiende niveles de reposición y alerte sobre riesgo de sobrestock. El área financiera estimó los flujos netos de caja que produciría el proyecto durante cinco años mediante reducción de obsolescencia, menores compras urgentes y recuperación de ventas perdidas.\n\n" +
      "Dato clave obligatorio: Los importes anuales son flujos netos de caja ya calculados. No deben calcularse ingresos, costos, depreciación ni impuestos; solo aplicar las fórmulas del VAN y del PRI.",
    dataTables: [
      {
        title: "Datos del proyecto",
        headers: ["Variable", "Información"],
        rows: [
          ["Inversión inicial (I₀)", "US$ 465,000"],
          ["Horizonte", "5 años"],
          ["Tasa de descuento (k)", "13% anual"],
          ["Momento de la inversión", "Inicio del año 0"],
          ["Momento de los flujos", "Final de cada año"],
          ["PRI máximo permitido por política", "4 años"]
        ]
      },
      {
        title: "Flujos netos de caja proyectados",
        headers: ["Año", "Flujo neto de caja (FNC)"],
        rows: [
          ["1", "US$ 105,000"],
          ["2", "US$ 135,000"],
          ["3", "US$ 165,000"],
          ["4", "US$ 195,000"],
          ["5", "US$ 225,000"]
        ]
      }
    ],
    steps: [
      {
        title: "Pregunta 1: Cálculo del VAN utilizando una tasa de descuento del 13% anual",
        formula: "VAN = −I₀ + Σ [ FNC_t / (1 + 0.13)^t ]  para t = 1..5",
        calculation:
          "Descontamos cada flujo neto de caja a la tasa k = 13% (0.13):\n" +
          "• Año 1: (1.13)^1 = 1.130000  →  VP₁ = 105,000 / 1.130000 = US$ 92,920.35\n" +
          "• Año 2: (1.13)^2 = 1.276900  →  VP₂ = 135,000 / 1.276900 = US$ 105,724.80\n" +
          "• Año 3: (1.13)^3 = 1.442897  →  VP₃ = 165,000 / 1.442897 = US$ 114,353.28\n" +
          "• Año 4: (1.13)^4 = 1.630474  →  VP₄ = 195,000 / 1.630474 = US$ 119,597.15\n" +
          "• Año 5: (1.13)^5 = 1.842435  →  VP₅ = 225,000 / 1.842435 = US$ 122,120.99\n\n" +
          "Suma de Valores Presentes (VP₁ a VP₅):\n" +
          "   92,920.35 + 105,724.80 + 114,353.28 + 119,597.15 + 122,120.99 = US$ 554,716.57\n\n" +
          "Cálculo del VAN:\n" +
          "   VAN = 554,716.57 − 465,000.00 = +US$ 89,716.57\n\n" +
          "Referencia adicional: TIR = 19.67% anual (> 13%).",
        table: {
          headers: ["Año (t)", "Flujo Neto (FNC)", "Factor (1.13)^t", "Valor Presente (VP)"],
          rows: [
            ["0", "−US$ 465,000.00", "1.000000", "−US$ 465,000.00"],
            ["1", "US$ 105,000.00", "1.130000", "US$ 92,920.35"],
            ["2", "US$ 135,000.00", "1.276900", "US$ 105,724.80"],
            ["3", "US$ 165,000.00", "1.442897", "US$ 114,353.28"],
            ["4", "US$ 195,000.00", "1.630474", "US$ 119,597.15"],
            ["5", "US$ 225,000.00", "1.842435", "US$ 122,120.99"],
            ["Suma VP (Años 1–5)", "US$ 825,000.00", "—", "US$ 554,716.57"],
            ["VAN (al 13%)", "—", "—", "+US$ 89,716.57"]
          ]
        },
        result: "VAN (13%) = +US$ 89,716.57 (TIR = 19.67%)",
        meaning:
          "El valor presente de los flujos netos futuros (US$ 554,716.57) excede en US$ 89,716.57 la inversión inicial de US$ 465,000."
      },
      {
        title: "Cálculo paso a paso de la TIR (Tanteo + Interpolación)",
        formula: "0 = −465,000 + 105,000/(1+r)¹ + 135,000/(1+r)² + 165,000/(1+r)³ + 195,000/(1+r)⁴ + 225,000/(1+r)⁵  |  TIR ≈ k₁ + (k₂ − k₁) × [VAN₁ / (VAN₁ − VAN₂)]",
        calculation:
          "Como al 13% el VAN fue positivo (+US$ 89,716.57), probamos tasas mayores hasta que el VAN cruce por cero:\n\n" +
          "1) Prueba con k₁ = 19% (0.19):\n" +
          "   • VP₁ = 105,000 / 1.19¹ = 88,235.29  |  VP₂ = 135,000 / 1.19² = 95,332.25\n" +
          "   • VP₃ = 165,000 / 1.19³ = 97,913.61  |  VP₄ = 195,000 / 1.19⁴ = 97,240.41  |  VP₅ = 225,000 / 1.19⁵ = 94,286.11\n" +
          "   • Σ VP(19%) = US$ 473,007.67  →  VAN₁ = 473,007.67 − 465,000 = +US$ 8,007.67 (> 0)\n\n" +
          "2) Prueba con k₂ = 20% (0.20):\n" +
          "   • VP₁ = 105,000 / 1.20¹ = 87,500.00  |  VP₂ = 135,000 / 1.20² = 93,750.00\n" +
          "   • VP₃ = 165,000 / 1.20³ = 95,486.11  |  VP₄ = 195,000 / 1.20⁴ = 94,039.35  |  VP₅ = 225,000 / 1.20⁵ = 90,422.45\n" +
          "   • Σ VP(20%) = US$ 461,197.92  →  VAN₂ = 461,197.92 − 465,000 = −US$ 3,802.08 (< 0)\n\n" +
          "3) Interpolación lineal entre 19% y 20%:\n" +
          "   TIR ≈ 19% + (20% − 19%) × [8,007.67 / (8,007.67 − (−3,802.08))]\n" +
          "   TIR ≈ 19% + (8,007.67 / 11,809.75) = 19% + 0.68% = 19.68%\n\n" +
          "4) Exacto en Excel: =TIR(-465000; 105000; 135000; 165000; 195000; 225000) = 19.67%",
        result: "TIR = 19.67% anual (interpolado: 19.68%) > k = 13%",
        meaning: "La rentabilidad anual real (19.67%) supera el 13% exigido con un margen de seguridad de +6.67 puntos porcentuales."
      },
      {
        title: "Pregunta 2: Interpretación del VAN — ¿La solución de IA crea valor?",
        formula: "VAN > 0 → La solución crea valor económico neto",
        calculation:
          "• VAN = +US$ 89,716.57 > 0\n" +
          "• TIR = 19.67% vs tasa exigida de 13% → Margen de rentabilidad superior en +6.67 puntos porcentuales.\n" +
          "• Excedente relativo sobre la inversión: 89,716.57 / 465,000 = +19.29% de valor neto adicional hoy.",
        result: "SÍ CREA VALOR (+US$ 89,716.57 en valor presente)",
        meaning:
          "La IA predictiva de inventarios crea valor económico real: además de recuperar la inversión y rendir el 13% anual exigido por la empresa, genera un excedente neto de US$ 89,716.57 en dólares actuales."
      },
      {
        title: "Pregunta 3: Cálculo del PRI simple y momento aproximado de recuperación",
        formula: "PRI = Año anterior + (Inversión pendiente / FNC del año de recuperación)",
        calculation:
          "Acumulación de flujos netos:\n" +
          "• Año 1: 105,000  (Saldo: −360,000)\n" +
          "• Año 2: 105,000 + 135,000 = 240,000  (Saldo: −225,000)\n" +
          "• Año 3: 240,000 + 165,000 = 405,000  (Saldo: −60,000)\n" +
          "• Año 4: 405,000 + 195,000 = 600,000  (Saldo: +135,000 → ¡Recuperación en Año 4!)\n" +
          "• Año 5: 600,000 + 225,000 = 825,000  (Saldo final: +360,000)\n\n" +
          "Cálculo exacto:\n" +
          "• Saldo pendiente al cierre del Año 3 = 465,000 − 405,000 = US$ 60,000\n" +
          "• Fracción del Año 4 = 60,000 / 195,000 = 0.3077 años (≈ 0.31 años)\n" +
          "• PRI = 3 + 0.31 = 3.31 años (aproximadamente 3 años y 3.7 meses).",
        table: {
          headers: ["Año", "Flujo Neto (FNC)", "FNC Acumulado", "Saldo por recuperar"],
          rows: [
            ["0", "−US$ 465,000", "US$ 0", "−US$ 465,000"],
            ["1", "US$ 105,000", "US$ 105,000", "−US$ 360,000"],
            ["2", "US$ 135,000", "US$ 240,000", "−US$ 225,000"],
            ["3", "US$ 165,000", "US$ 405,000", "−US$ 60,000"],
            ["4", "US$ 195,000", "US$ 600,000", "+US$ 135,000"],
            ["5", "US$ 225,000", "US$ 825,000", "+US$ 360,000"]
          ]
        },
        result: "PRI simple = 3.31 años (≈ 3 años y 3.7 meses)",
        meaning:
          "El capital invertido se recupera en el primer cuatrimestre del Año 4, dejando 1.69 años completos de flujos netos positivos libres."
      },
      {
        title: "Pregunta 4: Comparación de las conclusiones obtenidas mediante VAN y PRI",
        formula: "Alineación entre rentabilidad descontada (VAN) y velocidad de recuperación (PRI)",
        calculation:
          "• Conclusión del VAN (+US$ 89,716.57 > 0): El proyecto es rentable y crea valor descontado al 13%.\n" +
          "• Conclusión del PRI (3.31 años < 4 años): El proyecto ofrece liquidez adecuada y recupera antes del tope exigido.\n" +
          "• Ambos criterios son consistentes y refuerzan la misma decisión.",
        result: "Conclusiones coherentes y favorables en ambos indicadores",
        meaning:
          "El proyecto combina creación de valor sólida con un plazo de recuperación controlado. Ninguno de los dos indicadores presenta señales de alerta."
      },
      {
        title: "Pregunta 5: Evaluación frente a la política (VAN positivo y PRI máximo de 4 años)",
        formula: "Aprobar si: VAN > 0  Y  PRI ≤ 4.00 años",
        calculation:
          "• Criterio 1 (VAN > 0): +US$ 89,716.57 > 0 → CUMPLE.\n" +
          "• Criterio 2 (PRI ≤ 4 años): 3.31 años ≤ 4.00 años (holgura de 0.69 años / ~8.3 meses) → CUMPLE.",
        table: {
          headers: ["Criterio de política", "Umbral exigido", "Resultado obtenido", "Estado"],
          rows: [
            ["VAN (al 13%)", "> US$ 0", "+US$ 89,716.57", "CUMPLE"],
            ["PRI simple", "≤ 4.00 años", "3.31 años", "CUMPLE"]
          ]
        },
        result: "DEBE APROBARSE — Cumple ambos criterios de política financiera",
        meaning:
          "La solución de IA predictiva debe aprobarse porque satisface ambas condiciones de política y ataca directamente los problemas de obsolescencia y quiebres de stock en las más de 4,000 referencias."
      }
    ],
    meaningGlobal:
      "El proyecto de IA predictiva para planificación de inventarios en TecnoDistribución Andina S.A.C. es financieramente viable y debe aprobarse: genera un VAN de +US$ 89,716.57 a una tasa exigente del 13% (TIR = 19.67%) y recupera la inversión de US$ 465,000 en 3.31 años, cumpliendo con holgura ambos requisitos de la política financiera (VAN > 0 y PRI ≤ 4 años).",
    importantParts: [
      "Presta atención a la tasa de descuento del 13% (distinta al 11% del Caso 4 y al 12% del Caso 6): los factores son 1.13, 1.2769, 1.442897, 1.630474 y 1.842435.",
      "La suma nominal de flujos (US$ 825,000) cae a US$ 554,716.57 en valor presente al 13%: el descuento absorbe US$ 270,283.43 por el valor del dinero en el tiempo.",
      "En proyectos de IA predictiva, la calidad histórica de los datos de inventario y ventas es crítica para que los flujos proyectados (reducción de sobrestock y quiebres) se cumplan en la realidad."
    ]
  }
];
