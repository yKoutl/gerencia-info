window.EXAMEN_DATA = {
  protocol: [
    {
      step: 1,
      title: "Identifica el tipo de caso en 30 segundos",
      detail: "¿Es (A) Proyecto único con costos y beneficios, (B) Comparación Alternativa A vs B, o (C) Flujos netos ya calculados? Lee primero los 'Supuestos obligatorios' o 'Dato clave'."
    },
    {
      step: 2,
      title: "Separa y suma la Inversión Inicial (Año 0)",
      detail: "Suma todos los rubros del Año 0 (implementación, licencias, migración, capacitación, contingencia). Verifica si el caso ya te da el total o debes sumarlo."
    },
    {
      step: 3,
      title: "Detecta trampas ocultas antes de calcular",
      detail: "Busca 4 cosas: (1) Costo extraordinario en Año 2, 3 o 4; (2) Valor residual en el último año; (3) Costos mensuales × 12; (4) Si el enunciado dice 'flujos netos de caja', NO restes costos ni impuestos."
    },
    {
      step: 4,
      title: "Arma la tabla Año 0 a Año N",
      detail: "Por cada año coloca: Costo operativo, Costo extraordinario, Beneficio económico, Valor residual y Flujo Neto = Beneficio + Valor Residual − Costo Operativo − Costo Extraordinario."
    },
    {
      step: 5,
      title: "Calcula TCO y ROI en el orden del curso",
      detail: "TCO bruto = I₀ + Σ Costos Op. + Σ Extraordinarios. En comparativos A vs B: TCO neto = TCO bruto − Beneficios. Para el ROI usa SIEMPRE TCO bruto en el denominador: ROI = [(Beneficios − TCO bruto) / TCO bruto] × 100."
    },
    {
      step: 6,
      title: "Calcula PRI, VAN y TIR (si hay tasa de descuento)",
      detail: "PRI simple: acumula flujos netos hasta alcanzar I₀ y aplica Año anterior + (Saldo pendiente / Flujo del año). VAN: divide cada flujo entre (1 + k)^t, suma todos y resta I₀. Recuerda: VAN > 0 equivale a TIR > k."
    },
    {
      step: 7,
      title: "Da una recomendación ejecutiva en 3 capas",
      detail: "Nunca digas solo 'sí conviene'. Di: (1) Veredicto claro (Aprobar / Recomendar Alt. B), (2) Sustento con 3–4 indicadores numéricos, (3) Condición de control de riesgos (seguridad, privacidad, adopción, consumo cloud o piloto)."
    }
  ],
  oralScripts: [
    {
      topic: "Cuando explicas el TCO bruto y TCO neto",
      script: "“El TCO bruto suma la inversión inicial del Año 0 más todos los costos operativos y extraordinarios durante los 5 años. Al restarle los beneficios acumulados obtenemos el TCO neto: como resulta negativo, significa que los beneficios superaron completamente el costo total del proyecto y generaron un excedente neto.”"
    },
    {
      topic: "Cuando explicas el ROI",
      script: "“El ROI es de X%, lo que significa que, por cada sol o dólar invertido en el costo total del proyecto, además de recuperar el capital, la empresa obtiene X centavos de ganancia neta acumulada en el horizonte. Sin embargo, el ROI por sí solo no basta porque no considera el valor del dinero en el tiempo.”"
    },
    {
      topic: "Cuando explicas el VAN",
      script: "“Descontando los flujos netos anuales a la tasa mínima exigida de k%, obtenemos un VAN positivo de [monto]. Esto significa que el proyecto no solo recupera la inversión inicial y rinde el k% anual exigido, sino que además crea [monto] de riqueza adicional a valor presente.”"
    },
    {
      topic: "Cuando explicas el PRI (simple y descontado)",
      script: "“La inversión inicial se recupera en X.XX años (en el transcurso del Año Y). Como este plazo es menor al horizonte de evaluación y cumple el PRI máximo permitido por la política de la empresa, el riesgo de liquidez es controlado.”"
    },
    {
      topic: "Cuando explicas la TIR",
      script: "“La TIR del proyecto es de X%, la cual supera ampliamente la tasa de descuento mínima de k%. Esto confirma que el proyecto crea valor y ofrece un margen de seguridad importante frente a posibles aumentos en el costo de capital.”"
    },
    {
      topic: "Cuando eliges la opción con mayor TCO bruto (Casos 3, 5)",
      script: "“Aunque la Alternativa A tiene un TCO bruto ligeramente menor, elegir solo por TCO sería un error porque el TCO solo mide costos. La Alternativa B genera beneficios significativamente mayores, logrando un TCO neto mucho más favorable y un ROI superior, además de mejor escalabilidad operativa.”"
    },
    {
      topic: "Cuando cierras la recomendación al Directorio",
      script: "“Por lo tanto, recomiendo aprobar el proyecto porque cumple todos los criterios financieros (VAN positivo, ROI favorable y PRI dentro de la política). Como buena práctica de Gerencia Informática, recomiendo acompañarlo con control de costos cloud/FinOps, gestión del cambio y controles de seguridad y privacidad.”"
    }
  ],
  oralTraps: [
    {
      q: "¿Por qué un proyecto puede tener ROI positivo y al mismo tiempo VAN negativo?",
      a: "Porque el ROI suma dinero nominal sin descontar el tiempo, mientras que el VAN descuenta cada flujo con la tasa k. Si los flujos llegan muy tarde o el rendimiento real del proyecto (TIR) es menor que la tasa exigida (0 < TIR < k), el ROI sale positivo pero el VAN sale negativo.",
      tip: "Frase clave: 'El ROI ignora el valor del dinero en el tiempo; ocurre cuando 0 < TIR < k'."
    },
    {
      q: "¿Por qué no elegiste la alternativa con menor TCO bruto?",
      a: "Porque el TCO solo mide egresos. Cuando las alternativas generan beneficios diferentes (más ventas, menos caídas, mayor escalabilidad), debo decidir usando TCO neto, ROI y VAN, no el TCO bruto aislado.",
      tip: "Frase clave: 'El menor TCO solo manda cuando ambas opciones entregan exactamente el mismo beneficio'."
    },
    {
      q: "Si el ROI es positivo, ¿ya puedo aprobar el proyecto?",
      a: "No. El ROI positivo es necesario pero no suficiente: no considera el valor del dinero en el tiempo (el VAN podría ser negativo), no mide liquidez (PRI) ni evalúa riesgos críticos de seguridad, privacidad o dependencia del proveedor.",
      tip: "Menciona siempre los 3 vacíos del ROI: tiempo (VAN), liquidez (PRI) y riesgos TI."
    },
    {
      q: "¿Aprobarías un proyecto con PRI corto pero VAN negativo?",
      a: "No. El PRI solo mide qué tan rápido recuperas los montos nominales, no si creas valor. Un VAN negativo demuestra que el proyecto destruye riqueza respecto al costo de capital.",
      tip: "Frase clave: 'El PRI es un filtro de liquidez, jamás reemplaza al VAN'."
    },
    {
      q: "¿Y si tiene VAN muy alto pero supera el PRI máximo permitido por la empresa?",
      a: "No lo apruebo tal como está porque incumple la política de liquidez. Propondría reformularlo por fases (MVP), migrar a esquema SaaS con menor inversión inicial o revisar la capacidad real de caja con Finanzas.",
      tip: "Demuestra criterio gerencial: no solo rechaces, propón hacerlo por fases."
    },
    {
      q: "¿Cómo tratas un valor residual al final del Año 5?",
      a: "Se suma como un ingreso de caja positivo en el último año (Año 5). Aumenta el flujo neto del Año 5 (se descuenta con (1+k)^5 en el VAN) y se incluye en los beneficios totales del ROI.",
      tip: "Error mortal a evitar: nunca lo restes de la inversión inicial del Año 0."
    },
    {
      q: "¿Cómo afecta un costo extraordinario en el Año 2 o Año 3?",
      a: "Se suma al TCO bruto total y se resta del flujo neto de ese año específico, reduciendo el flujo de caja de ese periodo, bajando el VAN y pudiendo retrasar el PRI.",
      tip: "En el Caso 2 (USD 18,000 en Año 2), reduce el flujo del Año 2 pero NO impide recuperar la inversión."
    },
    {
      q: "Si los beneficios de IA son ventas estimadas no demostradas, ¿qué haces?",
      a: "Separo beneficios duros (ahorros medibles) de blandos (ventas estimadas), aplico un análisis de sensibilidad (ej. −15% o sin esas ventas) y propongo un piloto o prueba de concepto (PoC) antes de escalar.",
      tip: "Palabras que ama el profesor: 'criterio conservador', 'PoC/piloto' y 'análisis de sensibilidad'."
    },
    {
      q: "Si TCO, ROI, VAN y PRI dan conclusiones distintas, ¿cuál manda?",
      a: "Orden jerárquico: 1° VAN (creación de valor), 2° PRI (cumplimiento de política de liquidez), 3° TIR/ROI (eficiencia relativa), 4° TCO (control del gasto total) y 5° riesgos no financieros (seguridad, privacidad, vendor lock-in).",
      tip: "Memoriza: VAN → PRI → TIR/ROI → TCO → Riesgos TI."
    },
    {
      q: "¿Aprobarías un proyecto con VAN positivo, buen ROI y PRI corto si tiene riesgo grave de privacidad o vendor lock-in?",
      a: "No de inmediato. Una brecha de seguridad o multas regulatorias destruyen el VAN proyectado. Condicionaría la aprobación a implementar controles (SLA, cláusulas de salida, cifrado, cumplimiento) e incluir su costo en el flujo.",
      tip: "Conecta finanzas con Gobierno TI (COBIT: EDM03 riesgo, APO10 proveedores)."
    }
  ],
  oralCases: [
    {
      id: "oc-1",
      title: "Caso Oral 1: Migración ERP a Cloud (Proyecto Único con Costo Extraordinario y VR)",
      context: "Distribuciones Andinas evalúa migrar su ERP a la nube a 5 años (k = 12%, PRI máx = 4 años).\n• Inversión Inicial (Año 0): USD 85,000 | Costo extraordinario ciberseguridad Año 3: USD 15,000 | Valor residual Año 5: USD 5,000\n• Resultados obtenidos: TCO = USD 280,000 | ROI = 20.36% (con VR) | PRI Simple = 3.74 años | VAN (12%) = +USD 11,337.38 | TIR = 16.37%",
      questions: [
        {
          q: "1. ¿Recomiendas aprobar el proyecto? Susténtalo en 20 segundos con 3 indicadores.",
          a: "Sí, recomiendo aprobarlo porque cumple con los criterios financieros: genera un VAN positivo de +USD 11,337.38 al 12% (crea riqueza real), su TIR de 16.37% supera la tasa exigida de 12%, tiene un ROI acumulado de 20.36% y recupera la inversión en 3.74 años, dentro del límite de 4 años."
        },
        {
          q: "2. ¿Qué pasa si los beneficios proyectados fueran 15% menores (sensibilidad)?",
          a: "El VAN bajaría con fuerza e incluso podría volverse cercano a cero o negativo, y el PRI superaría el límite de 4 años porque el margen de seguridad (TIR 16.37% vs k 12% = 4.37%) es moderado. Por eso hay que monitorear de cerca la captura de beneficios desde el Año 1."
        },
        {
          q: "3. ¿Cómo trataste el costo extraordinario del Año 3 (USD 15,000) y el valor residual del Año 5 (USD 5,000)?",
          a: "El costo extraordinario de USD 15,000 se sumó al TCO total y se restó del flujo neto del Año 3. El valor residual de USD 5,000 se sumó como ingreso de caja positivo en el Año 5, aumentando el flujo del último año y el VAN."
        },
        {
          q: "4. ¿Por qué un proyecto como este podría tener ROI positivo (+20.36%) y, si la tasa subiera a 18%, tener VAN negativo?",
          a: "Porque el ROI suma flujos nominales sin descontar el tiempo. Si el costo de capital exigido (18%) supera la TIR del proyecto (16.37%), el proyecto sigue ganando en papel (ROI > 0) pero destruye valor frente a lo que exige la empresa (VAN < 0)."
        }
      ]
    },
    {
      id: "oc-2",
      title: "Caso Oral 2: On-Premise vs. Cloud (Trampa del Menor TCO Bruto)",
      context: "EduTech Perú S.A.C. compara dos opciones a 5 años (sin tasa de descuento):\n• Alt. A (Renovar On-Premise): TCO Bruto = S/ 637,000 | Beneficios 5 años = S/ 300,000 | TCO Neto = +S/ 337,000 | ROI = −52.90%\n• Alt. B (Migrar a Cloud): TCO Bruto = S/ 652,000 | Beneficios 5 años = S/ 835,000 | TCO Neto = −S/ 183,000 | ROI = +28.07%",
      questions: [
        {
          q: "1. ¿Por qué NO eliges la Alternativa A si su TCO Bruto (S/ 637,000) es menor que el de la Alternativa B (S/ 652,000)?",
          a: "Porque el TCO bruto solo mide costos, no beneficios. Elegir por menor TCO solo es correcto cuando ambas opciones entregan exactamente el mismo beneficio. Aquí Cloud genera S/ 835,000 en beneficios frente a S/ 300,000 de On-Premise."
        },
        {
          q: "2. ¿Qué significa que el TCO Neto de Cloud salga negativo (−S/ 183,000)?",
          a: "Es un resultado favorable: significa que los beneficios acumulados en los 5 años (S/ 835,000) superaron completamente al TCO bruto (S/ 652,000), dejando un excedente neto de S/ 183,000."
        },
        {
          q: "3. ¿Por qué en la fórmula del ROI usaste S/ 652,000 (TCO bruto) como denominador y no S/ 52,000 (inversión inicial)?",
          a: "Porque en modelos Cloud/SaaS la inversión inicial es baja pero los pagos anuales por suscripción son altos. Usar el TCO bruto como denominador permite comparar de forma justa contra On-Premise considerando el costo total de los 5 años."
        },
        {
          q: "4. ¿Qué riesgo clave deberías controlar al aprobar Cloud?",
          a: "El consumo variable por picos de demanda (implementar gobierno FinOps y alertas de presupuesto), ciberseguridad/privacidad de datos educativos y cláusulas de salida para evitar vendor lock-in."
        }
      ]
    },
    {
      id: "oc-3",
      title: "Caso Oral 3: Asistente de IA con Beneficios Comerciales y Riesgo de Datos",
      context: "ConectaRetail evalúa un Asistente de IA para atención al cliente. La mitad de los beneficios proviene de 'ventas recuperadas por respuesta 24/7' que aún son estimaciones comerciales.\n• Alt. B (IA como servicio): TCO Bruto = US$ 761,000 | Beneficios = US$ 1,125,000 | TCO Neto = −US$ 364,000 | ROI = +47.83%",
      questions: [
        {
          q: "1. Las ventas recuperadas por IA todavía no están demostradas. ¿Qué haces antes de dar por bueno ese ROI de 47.83%?",
          a: "Separo los beneficios duros (ahorro de horas operativas) de los blandos (ventas estimadas), aplico un análisis de sensibilidad (escenario pesimista sin esas ventas o −15%) y propongo ejecutar primero un piloto/PoC de 60–90 días para medir la conversión real."
        },
        {
          q: "2. Si el proyecto tuviera VAN positivo, buen ROI y PRI corto, pero presenta riesgo crítico de privacidad de datos y dependencia del proveedor, ¿lo apruebas?",
          a: "No de inmediato. Una brecha de privacidad o multas regulatorias destruirían el VAN proyectado. Condicionaría la aprobación a controles de seguridad, anonimización/cifrado, SLA claros y cláusulas de portabilidad, incluyendo el costo de esos controles en el flujo."
        },
        {
          q: "3. ¿Qué ventaja financiera tiene IA como servicio frente a desarrollo propio de IA?",
          a: "Menor inversión inicial (US$ 76,000 vs US$ 248,000), evita el costo extraordinario de reentrenamiento mayor en el Año 3 (US$ 38,000), reduce el riesgo de obsolescencia tecnológica y permite escalar más rápido."
        }
      ]
    },
    {
      id: "oc-4",
      title: "Caso Oral 4: Conflicto entre VAN, PRI y Sensibilidad (Política Financiera)",
      context: "Un proyecto de Analítica Cloud tiene:\n• Escenario Base: VAN = +US$ 80,444 | PRI Simple = 3.27 años | Política máxima de PRI = 3.5 años\n• Escenario Estrés (−10% en flujos): VAN = +US$ 40,400 | PRI Simple = 3.54 años",
      questions: [
        {
          q: "1. ¿El proyecto cumple la política en el escenario base? ¿Y qué alerta muestra el análisis de sensibilidad?",
          a: "En el escenario base SÍ cumple ambos criterios (VAN > 0 y PRI 3.27 ≤ 3.5 años). Sin embargo, ante una caída de solo 10% en flujos, aunque el VAN sigue positivo (+US$ 40,400), el PRI sube a 3.54 años y rompe el límite de liquidez de 3.5 años."
        },
        {
          q: "2. Si otro proyecto alternativo tuviera un PRI de 1.8 años pero un VAN negativo (−US$ 15,000), ¿lo aprobarías?",
          a: "No. Un PRI corto solo indica recuperación nominal rápida, pero un VAN negativo demuestra que el proyecto destruye valor respecto al costo de oportunidad del capital. El PRI es un filtro de liquidez, nunca reemplaza al VAN."
        },
        {
          q: "3. ¿Qué recomendarías al Directorio si el proyecto es estratégicamente clave pero su PRI queda al límite?",
          a: "Proponer una implementación por fases (MVP) para reducir el desembolso inicial del Año 0, priorizar los módulos que generan ahorros inmediatos y revisar con Finanzas la capacidad de caja."
        }
      ]
    }
  ],
  examClues: [
    {
      title: "Indicio 1: Crecimiento en 2 tramos + Fee condicional por picos",
      clue: "Ej. '+10% desde mes 5, +8% adicional desde mes 9' y 'Fee > 55,000 trans/mes desde mes 9'.",
      action: "Calcula primero el volumen mensual exacto de los meses 9–12 antes de sumar el fee. Si no supera el umbral (ej. 49,896 < 55,000), ese fee es USD 0 (¡es una trampa!)."
    },
    {
      title: "Indicio 2: Costos semivariables y costos mensuales que cambian por año",
      clue: "Ej. 'Auto-scaling USD 300/mes desde mes 9' o 'Costo mensual USD 2,800 (años 1–2) y USD 3,200 (años 3–5)'.",
      action: "Multiplica mensual × 12 para años completos, pero si dice 'desde mes 9' multiplica solo por 4 meses (9, 10, 11 y 12)."
    },
    {
      title: "Indicio 3: 'Beneficios netos proyectados' + 'Costos adicionales de operación'",
      clue: "Como en el Problema 3 del Examen Final 2026-I: arriba dice beneficios netos, abajo da costos adicionales.",
      action: "NO los uses directo: resta esos costos adicionales año por año para hallar el flujo neto real y súmalos al TCO."
    },
    {
      title: "Indicio 4: Proyectos que NO son viables o dan ROI+ con VAN−",
      clue: "Pregunta tipo: 'Si bajan 15%, ¿el VAN sigue siendo positivo?' (cuando ya era negativo en base).",
      action: "Nunca asumas que todo sale positivo. Si da VAN < 0, dilo claro ('no era positivo y empeora'), y en la pregunta estratégica final propón piloto/MVP o renegociar I₀."
    }
  ]
};
