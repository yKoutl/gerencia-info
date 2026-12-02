window.PPTS_TEMA12 = [
  {
    id: "tema-12-2026-ii",
    title: "Tema 12 (2026-II) — Gestión Financiera de TI (Edición 2026)",
    file: "01_ppts/Tema_12_2026_II.pdf",
    badge: "50 slides",
    description:
      "Versión actualizada y rigurosa sobre Gestión Financiera de TI: clasificación avanzada de costos, economía unitaria (FinOps 2025 y TBM), presupuestos Run/Grow/Transform con rolling forecast, valoración completa (TCO VP, ROI, VOI, VAN, TIR/MIRR, Payback descontado, PI, CAE), análisis cuantitativo de riesgo (sensibilidad, escenarios, Monte Carlo, opciones reales, EMV), Benefits Realization Management y decisión multicriterio.",
    versionNotes:
      "Rediseño integral respecto a la versión 2026 (52 slides). Principales cambios: (1) Corrige errores técnicos de la versión anterior: códigos COBIT 2019 (EDM02 beneficios, EDM03 riesgo, APO06 costos, APO10 proveedores en lugar de BAI10), diferencia entre markup y margen real sobre precio (slides 12 y 18), beneficio bruto vs. neto en ROI (slide 29) y cálculo exacto del VAN ($9,421.49 en slide 32). (2) Incorpora temas nuevos ausentes en 2026: ciclo de decisión de 7 pasos, reglas de flujo incremental y exclusión de costos hundidos, costos escalonados y fórmula sin doble conteo, economía unitaria, FinOps Framework 2025, TBM (showback/chargeback), punto de equilibrio, presupuesto Run/Grow/Transform, rolling forecast y puente de variación, VOI, TIR/MIRR, Payback descontado, PI, CAE, sensibilidad (tornado), escenarios, simulación Monte Carlo, opciones reales/stage-gates, Benefits Realization (PMI), EMV y priorización multicriterio ponderada. (3) Reemplaza la actividad simple de 3 años por un caso integrado a 5 años con descuento donde TCO nominal y ROI favorecen al sistema interno pero TCO VP y VAN favorecen a SaaS. (4) Compacta las secciones descriptivas de 2026 (5 estrategias clásicas de reducción, matriz 2x2 simple y tabla cualitativa de 7 riesgos).",
    slides: [
      {
        number: 1,
        title: "Portada — Gestión Financiera de TI (Edición 2026)",
        summary:
          "Presenta el Tema 12 en su edición 2026 bajo el enfoque de análisis financiero orientado a TI: transitar desde el control de costos y presupuesto hacia la creación de valor, gestión del riesgo y toma de decisiones tecnológicas.",
        meaning:
          "Marca el giro del curso: las finanzas de TI ya no son solo contabilidad de gastos, sino el lenguaje para justificar inversiones tecnológicas frente al negocio.",
        important: [
          "Enfoque central: pasar de costos y presupuesto a valor, riesgo y decisiones tecnológicas.",
          "Edición 2026 actualizada con estándares modernos (ISO/IEC 38500:2024, COBIT 2019, FinOps 2025, TBM, PMI)."
        ],
        tags: ["Portada", "Gestión Financiera TI", "Valor"]
      },
      {
        number: 2,
        title: "Objetivos y Ruta de Aprendizaje",
        summary:
          "Define la secuencia de 5 bloques del tema: (1) Costos y drivers, (2) Presupuesto trazable y controlable, (3) Valoración (TCO, ROI, VAN y métricas complementarias), (4) Riesgo (sensibilidad, escenarios y contingencias) y (5) Decisión y recomendación sustentada.",
        meaning:
          "Es el mapa completo del tema: no basta calcular una fórmula aislada; el resultado esperado es sustentar una recomendación con cifras, riesgos y supuestos explícitos.",
        important: [
          "5 etapas: Costos → Presupuesto → Valoración → Riesgo → Decisión.",
          "Resultado esperado: sustentar una inversión TI con cifras, riesgos y supuestos explícitos."
        ],
        tags: ["Objetivos", "Ruta de Aprendizaje", "Inversión TI"]
      },
      {
        number: 3,
        title: "Ciclo Continuo de Decisión Financiera en TI",
        summary:
          "Presenta la gestión financiera de TI como un ciclo continuo de 7 pasos: (1) Demanda, (2) Alternativas (incluyendo escenario sin proyecto), (3) Costeo, (4) Valoración, (5) Decisión, (6) Beneficios post go-live y (7) Aprendizaje/reforecast.",
        meaning:
          "El objetivo no es gastar menos, sino asignar recursos donde generen mayor valor ajustado por riesgo, midiendo beneficios después de implementar.",
        important: [
          "Objetivo real: asignar recursos al mayor valor ajustado por riesgo, no simplemente gastar menos.",
          "Siempre comparar contra un escenario sin proyecto (línea base).",
          "Los beneficios se miden después del go-live y retroalimentan el reforecast."
        ],
        tags: ["Ciclo de Decisión", "Valor", "Portafolio"]
      },
      {
        number: 4,
        title: "TI: Centro de Costos vs. Habilitador de Valor",
        summary:
          "Contrasta dos modelos de gestión: como Centro de Costos (gestión reactiva, foco en disponibilidad, eficiencia, cumplimiento y pregunta '¿cómo gastar menos?') frente a Habilitador de Valor (conecta capacidades digitales con crecimiento, experiencia, resiliencia y velocidad; pregunta '¿qué valor obtenemos?').",
        meaning:
          "La operación básica sigue siendo indispensable, pero la madurez gerencial cambia cómo se mide y gobierna TI.",
        important: [
          "Centro de Costos pregunta: ¿cómo gastar menos?",
          "Habilitador de Valor pregunta: ¿qué valor obtenemos?",
          "La operación básica no desaparece; cambia su medición y gobierno."
        ],
        tags: ["Centro de Costos", "Habilitador de Valor", "Estrategia"]
      },
      {
        number: 5,
        title: "Gobierno de TI y Gestión Financiera: Referencias Actualizadas",
        summary:
          "Vincula la gestión financiera con ISO/IEC 38500:2024 (Evaluar, Dirigir y Monitorear) y los objetivos correctos de COBIT 2019: EDM02 (entrega de beneficios), EDM03 (optimización del riesgo), APO06 (presupuesto y costos) y APO10 (gestión de proveedores, aclarando que BAI10 es gestión de configuración).",
        meaning:
          "Aclara los códigos exactos de COBIT 2019 (corrigiendo errores frecuentes de versiones previas) y muestra que las finanzas de TI aportan transparencia, priorización y rendición de cuentas.",
        important: [
          "ISO/IEC 38500:2024: Evaluar, Dirigir y Monitorear (EDM).",
          "COBIT 2019 exacto: EDM02 = Beneficios, EDM03 = Riesgo, APO06 = Presupuesto y costos, APO10 = Proveedores.",
          "Trampa de examen: BAI10 corresponde a Configuración, NO a proveedores."
        ],
        tags: ["Gobierno TI", "COBIT 2019", "ISO 38500"]
      },
      {
        number: 6,
        title: "Mapa de Decisión Financiera: Una Pregunta, Una Herramienta",
        summary:
          "Asocia cada pregunta ejecutiva con su métrica: ¿Cuánto cuesta? → TCO; ¿Cuánto retorna? → ROI; ¿Qué valor crea hoy? → VAN; ¿Qué rendimiento ofrece? → TIR/MIRR; ¿Cuándo recupera? → Payback; ¿Qué cambia con riesgo? → Sensibilidad, escenarios y Monte Carlo.",
        meaning:
          "Ninguna métrica responde todo por sí sola; una buena decisión combina valor, riesgo, capacidad y estrategia.",
        important: [
          "TCO = costo ciclo de vida; ROI = retorno simple; VAN = valor creado hoy; TIR/MIRR = rendimiento implícito; Payback = tiempo de recuperación.",
          "Decisión = valor + riesgo + capacidad + estrategia."
        ],
        tags: ["TCO", "ROI", "VAN", "TIR", "Payback"]
      },
      {
        number: 7,
        title: "Reglas Previas al Cálculo: Horizonte, Moneda y Flujo Incremental",
        summary:
          "Establece 6 reglas antes de modelar: (1) Horizonte y fecha base, (2) Consistencia entre moneda/inflación (no mezclar flujos nominales con tasa real), (3) Tasa y riesgo explícitos, (4) Escenario sin proyecto, (5) Solo flujos incrementales y (6) Dueño del supuesto. Además exige excluir costos hundidos y separar valor monetizado, cuantificado y cualitativo.",
        meaning:
          "Evita los errores metodológicos más graves en evaluación de proyectos: sumar gastos pasados irrecuperables o descontar flujos con tasas inconsistentes.",
        important: [
          "No mezclar flujos nominales con tasa real (ni reales con tasa nominal).",
          "Incluir solo flujos incrementales causados por la decisión y excluir costos hundidos.",
          "Separar valor monetizado, cuantificado no monetario y cualitativo."
        ],
        tags: ["Flujos Incrementales", "Costos Hundidos", "Supuestos"]
      },
      {
        number: 8,
        title: "Comportamiento del Costo: Fijo, Variable, Semivariable y Escalonado",
        summary:
          "Clasifica los costos según cómo reaccionan al uso: Fijo (constante en rango relevante, ej. contrato anual), Variable (proporcional al driver: GB, transacción, ticket), Semivariable (cuota base + exceso) y Escalonado (la capacidad se añade por bloques: tramos de licencias, nodos o umbrales de soporte).",
        meaning:
          "En cloud y licenciamiento los costos rara vez son puramente lineales por los mínimos, compromisos y tramos de capacidad.",
        important: [
          "4 comportamientos: Fijo, Variable, Semivariable (base + consumo) y Escalonado (por bloques/tramos).",
          "Un costo fijo solo es fijo dentro de un rango relevante."
        ],
        tags: ["Costos Fijos", "Costos Variables", "Semivariable", "Escalonado"]
      },
      {
        number: 9,
        title: "Trazabilidad del Costo: Directo, Indirecto y Relevancia para la Decisión",
        summary:
          "Distingue dos ejes distintos de clasificación: (1) Atribución: Directo (se asigna sin reparto arbitrario) vs. Indirecto (requiere driver defendible: usuarios, tickets, horas); (2) Decisión: Evitable/Comprometido (cambia si se cancela) y Hundido/Oportunidad (el hundido no altera el futuro; oportunidad es la mejor alternativa sacrificada).",
        meaning:
          "Un mismo gasto puede ser fijo y directo a la vez; comportamiento y trazabilidad responden preguntas diferentes.",
        important: [
          "Directo = atribución directa; Indirecto = requiere driver de reparto defendible.",
          "Costo hundido no altera decisiones futuras; costo de oportunidad es la mejor alternativa sacrificada.",
          "Evitable vs. comprometido define qué desembolso realmente cambia si se elige o cancela una opción."
        ],
        tags: ["Costos Directos", "Costos Indirectos", "Costo de Oportunidad"]
      },
      {
        number: 10,
        title: "Modelo de Costo Total sin Doble Conteo",
        summary:
          "Formula el costo total por periodo como CT(Q) = CF + cv × Q + CI + CO, usando categorías mutuamente excluyentes: costos fijos (CF), variable unitario por volumen útil (cv × Q), indirectos asignados con driver (CI) y costo de oportunidad o impactos económicos no contabilizados (CO).",
        meaning:
          "Evita el error clásico de sumar dos veces el mismo gasto bajo etiquetas diferentes y separa claramente el costo contable del costo económico.",
        important: [
          "Fórmula: CT(Q) = CF + cv × Q + CI + CO.",
          "Tres controles: periodo/unidad de servicio, driver de indirectos y separar costo contable del económico."
        ],
        tags: ["Costo Total", "Fórmula CT", "Doble Conteo"]
      },
      {
        number: 11,
        title: "Economía Unitaria: Costo por Servicio, Usuario o Transacción",
        summary:
          "Define el Costo Unitario como Costo atribuible / Unidades útiles (estudiante activo, ticket resuelto, transacción, usuario activo/TB) bajo FinOps y TBM. Establece 3 pruebas de calidad: medir unidad útil (no capacidad ociosa), revisar tendencia/dispersión y respetar guardrails de calidad, seguridad y SLA.",
        meaning:
          "Permite saber si el crecimiento de la factura cloud es eficiente o un desperdicio: bajar el costo unitario destruyendo la seguridad o el SLA no es optimización.",
        important: [
          "Costo Unitario = Costo atribuible / Unidades útiles.",
          "Medir resultado entregado (unidad útil), no capacidad reservada.",
          "Aplicar guardrails: nunca reducir costo unitario deteriorando calidad, seguridad o SLA."
        ],
        tags: ["Economía Unitaria", "FinOps", "TBM"]
      },
      {
        number: 12,
        title: "Precio: No Confundir Markup con Margen Bruto",
        summary:
          "Demuestra matemáticamente la diferencia entre Markup sobre costo [(Precio − Costo)/Costo] y Margen bruto sobre precio [(Precio − Costo)/Precio]. Con costo de US$250: un markup de 30% da Precio = US$325 (margen real 23.08%), mientras que un margen bruto de 30% exige Precio = 250 / (1 − 0.30) = US$357.14.",
        meaning:
          "Un mismo '30%' produce dos precios muy distintos según se aplique sobre el costo o sobre el precio de venta. Confundirlos reduce la rentabilidad real.",
        important: [
          "Markup = (Precio − Costo) / Costo → Precio = Costo × (1 + markup).",
          "Margen bruto = (Precio − Costo) / Precio → Precio = Costo / (1 − margen).",
          "Ejemplo: costo $250 con 30% markup = $325 (23.08% margen); con 30% margen = $357.14."
        ],
        tags: ["Markup", "Margen Bruto", "Fijación de Precios"]
      },
      {
        number: 13,
        title: "Caso Práctico: Hosting Administrado y Punto de Equilibrio",
        summary:
          "Aplica el modelo a un servicio de hosting con CF = $3,600, cv = $160/cliente y Q = 40 clientes: CT = $10,000, costo unitario = $250, precio (markup 30%) = $325, margen de contribución = $165/cliente, utilidad a 40 clientes = $3,000 y Punto de Equilibrio Q* = 3,600 / (325 − 160) = 21.82 → 22 clientes.",
        meaning:
          "El punto de equilibrio indica el mínimo volumen comercial necesario para no perder dinero y conecta costos fijos, variables y precio en una sola ecuación.",
        important: [
          "Fórmula Punto de Equilibrio: Q* = CF / (Precio − cv).",
          "Margen de contribución = Precio − cv ($325 − $160 = $165/cliente).",
          "Q* = 3,600 / 165 = 21.82 → se requieren 22 clientes para cubrir costos."
        ],
        tags: ["Punto de Equilibrio", "Margen de Contribución", "Caso Práctico"]
      },
      {
        number: 14,
        title: "Costos y Drivers según el Entorno Tecnológico",
        summary:
          "Resume los drivers críticos en 4 entornos: Cloud (consumo, compromisos, egress, observabilidad), On-Premise (capacidad, energía, espacio, renovación, personal), Desarrollo (alcance, defectos, deuda técnica, mantenimiento) y Soporte (volumen, complejidad, SLA y resolución).",
        meaning:
          "No se controla igual un entorno cloud que un data center o un equipo de desarrollo: cada entorno exige su propio horizonte, driver y mecanismo de control.",
        important: [
          "Cloud: consumo, compromisos, egress (salida de datos) y observabilidad.",
          "Desarrollo: deuda técnica, defectos y alcance; On-premise: energía, renovación y capacidad."
        ],
        tags: ["Cloud", "On-Premise", "Drivers de Costo"]
      },
      {
        number: 15,
        title: "Optimizar Costos sin Destruir Valor",
        summary:
          "Presenta 6 palancas de ahorro real (no recorte lineal): Rightsizing, Programación/apagado de no productivos, Gestión de licencias, Automatización, Diseño/Sourcing (arquitectura y lock-in) y Demanda/Calidad (resguardando seguridad, continuidad y rendimiento).",
        meaning:
          "Primero se elimina el desperdicio antes de recortar capacidad crítica, y todo ahorro debe validarse como ahorro realizado, no solo proyectado en papel.",
        important: [
          "6 palancas: Rightsizing, Programación, Licencias, Automatización, Diseño/Sourcing, Demanda/Calidad.",
          "Regla clave: validar ahorro realizado, no solo identificado."
        ],
        tags: ["Optimización", "Rightsizing", "Ahorro TI"]
      },
      {
        number: 16,
        title: "FinOps Framework 2025: Responsabilidad Compartida",
        summary:
          "Introduce FinOps como disciplina colaborativa entre Ingeniería, Finanzas y Negocio basada en datos de costo, uso y valor, estructurada en 3 fases continuas: (1) Informar y Asignar, (2) Optimizar y (3) Operar y Gobernar, aplicable a nube, SaaS, data center, licencias e IA.",
        meaning:
          "FinOps no es una campaña puntual de recortes en AWS/Azure, sino un modelo operativo continuo para gobernar el gasto variable tecnológico con economía unitaria.",
        important: [
          "3 fases de FinOps: Informar y Asignar → Optimizar → Operar y Gobernar.",
          "Aplica hoy a cloud, SaaS, data center, licencias e IA.",
          "Une a Ingeniería, Finanzas y Negocio bajo responsabilidad compartida."
        ],
        tags: ["FinOps", "Cloud Economics", "Gobierno"]
      },
      {
        number: 17,
        title: "Transparencia del Costo: TBM, Showback y Chargeback",
        summary:
          "Explica la taxonomía TBM (Recursos → Torres tecnológicas → Servicios/productos → Unidades de negocio) y diferencia Showback (informa consumo y costo sin cobrar internamente) de Chargeback (transfiere efectivamente el cargo al área consumidora, exigiendo reglas maduras).",
        meaning:
          "Hacer visible quién consume qué tecnología cambia el comportamiento del negocio; conviene empezar por showback antes de aplicar chargeback.",
        important: [
          "TBM: Recursos → Torres tecnológicas → Servicios/productos → Unidades de negocio.",
          "Showback = solo informa (transparencia); Chargeback = transfiere el cobro real.",
          "Chargeback mal diseñado puede inducir conductas no deseadas (shadow IT)."
        ],
        tags: ["TBM", "Showback", "Chargeback"]
      },
      {
        number: 18,
        title: "Pausa de Comprobación: Costos y Precio",
        summary:
          "Resuelve 3 preguntas clave de comprobación: (1) Una licencia anual comprometida es costo fijo dentro del horizonte; (2) Cuota base más exceso es semivariable; (3) Para un CT unitario de US$1,000 con margen objetivo de 25%, el precio es 1,000 / (1 − 0.25) = US$1,333.33 (y NO 1,000 × 1.25 = 1,250).",
        meaning:
          "Refuerza el error más común en exámenes: aplicar markup cuando el enunciado pide margen objetivo sobre el precio.",
        important: [
          "Licencia anual comprometida = costo fijo en el horizonte.",
          "CT = $1,000 y margen 25% → Precio = 1,000 / 0.75 = $1,333.33 (NO × 1.25)."
        ],
        tags: ["Repaso", "Margen", "Costos"]
      },
      {
        number: 19,
        title: "Presupuesto de TI: Contrato Económico de la Estrategia",
        summary:
          "Presenta el presupuesto de TI dividido en 4 bloques estratégicos: Run (continuidad, soporte y cumplimiento), Grow (ampliar capacidades existentes), Transform (nuevos productos, plataformas o modelos) y Reserva (incertidumbre identificada y respuestas previstas).",
        meaning:
          "El presupuesto traduce la estrategia a dinero y muestra qué proporción se va solo en mantener las luces encendidas (Run) frente a innovar (Transform).",
        important: [
          "Modelo RGT + Reserva: Run (operación), Grow (crecimiento), Transform (innovación) y Reserva.",
          "Cada partida requiere responsable y supuesto explícito."
        ],
        tags: ["Presupuesto TI", "Run Grow Transform", "Reserva"]
      },
      {
        number: 20,
        title: "OPEX vs. CAPEX: Clasificación Contable y Decisión Económica",
        summary:
          "Diferencia OPEX (gasto del periodo, recurrente: suscripciones, soporte, consumo) de CAPEX (activo/inversión que se deprecia o amortiza según norma). Advierte que Cloud no es automáticamente OPEX ni el software siempre se capitaliza: depende del contrato y norma contable.",
        meaning:
          "La etiqueta contable OPEX/CAPEX importa para estados financieros, pero para decidir económicamente se modelan flujos de caja, TCO, beneficios y riesgo.",
        important: [
          "OPEX = gasto del periodo; CAPEX = activo que se deprecia/amortiza.",
          "Mito desmontado: Cloud no siempre es OPEX y software no siempre es CAPEX (depende de norma/contrato).",
          "La decisión económica se basa en flujos de caja, TCO y riesgo, no solo en la etiqueta contable."
        ],
        tags: ["OPEX", "CAPEX", "Contabilidad"]
      },
      {
        number: 21,
        title: "Arquitectura del Presupuesto de TI y Etiquetas de Trazabilidad",
        summary:
          "Organiza el presupuesto en 6 categorías (Personas y soporte, Infraestructura, Nube y SaaS, Software y datos, Seguridad y continuidad, Proyectos e innovación) y exige etiquetarlo multidimensionalmente por servicio, producto, iniciativa, centro de costo, proveedor y Run/Grow/Transform.",
        meaning:
          "Sin etiquetas de trazabilidad el presupuesto es una caja negra que impide saber cuánto cuesta cada servicio o iniciativa.",
        important: [
          "6 categorías base: Personas, Infraestructura, Nube/SaaS, Software/Datos, Seguridad/Continuidad, Proyectos/Innovación.",
          "Etiquetar por servicio, producto, iniciativa, centro de costo, proveedor y RGT."
        ],
        tags: ["Presupuesto TI", "Etiquetado", "Trazabilidad"]
      },
      {
        number: 22,
        title: "Ciclo Presupuestario Anual y Rolling Forecast",
        summary:
          "Detalla el ciclo anual en 8 pasos (Planificar, Estimar, Desafiar supuestos, Aprobar, Ejecutar, Monitorear, Reforecast, Cerrar y aprender) y explica la convivencia entre Presupuesto (compromiso aprobado) y Rolling Forecast (mejor estimación actual del cierre ante cambios).",
        meaning:
          "El rolling forecast no reescribe ni borra el presupuesto aprobado; simplemente hace visible a tiempo cómo cerrará el año para corregir desvíos.",
        important: [
          "8 pasos del ciclo anual (incluye desafiar supuestos y reforecast).",
          "Presupuesto = compromiso aprobado; Rolling Forecast = mejor estimación actual del cierre.",
          "Ambos deben convivir sin que el forecast borre el compromiso original."
        ],
        tags: ["Ciclo Presupuestario", "Rolling Forecast", "Control"]
      },
      {
        number: 23,
        title: "Roles y Rendición de Cuentas en Gestión Financiera TI",
        summary:
          "Asigna responsabilidades claras a 6 actores: Tecnología (drivers y alternativas), Finanzas (modelo, tasa, contabilidad y forecast), Negocio (patrocina y es dueño de beneficios), Compras (contratos, renovaciones y salida), Riesgo/Seguridad (exposición y controles) y Comité de Gobierno (decide y prioriza portafolio).",
        meaning:
          "La rendición de cuentas falla cuando TI pretende ser dueño de los beneficios comerciales: cada costo, beneficio y riesgo necesita un dueño específico.",
        important: [
          "Negocio es el dueño de los beneficios, no TI.",
          "Compras gestiona contratos, renovaciones y cláusulas de salida.",
          "Regla: cada costo tiene dueño, cada beneficio tiene dueño de negocio y cada riesgo tiene respuesta."
        ],
        tags: ["Roles", "Accountability", "Gobierno TI"]
      },
      {
        number: 24,
        title: "Ejemplo de Presupuesto Anual Universitario (US$525 mil)",
        summary:
          "Ilustra un presupuesto anual didáctico de US$525 mil distribuido en Run (58%), Grow (27%) y Transform (15%). Desglosa partidas: Personal y soporte ($180k), Cloud/SaaS ($95k), Infraestructura ($80k), Ciberseguridad ($70k), Sistemas académicos ($45k), Contingencia ($25k), Datos/BI ($20k) y Capacitación ($10k).",
        meaning:
          "Muestra cómo se ve un presupuesto equilibrado donde la mayor parte sostiene la operación (58%), pero reserva explícitamente fondos para crecimiento, transformación y contingencia.",
        important: [
          "Total didáctico: US$525 mil (58% Run, 27% Grow, 15% Transform).",
          "Incluye una reserva de contingencia explícita de US$25 mil dentro del total."
        ],
        tags: ["Ejemplo Presupuesto", "Run Grow Transform", "Contingencia"]
      },
      {
        number: 25,
        title: "Control Presupuestario: Variación, Driver y Acción",
        summary:
          "Presenta un puente de variación (waterfall) desde Budget ($525k) hasta Forecast ($548k, +US$23k o +4.38%) explicado por drivers: +$18k en Cloud, +$9k en Proveedor y −$4k en Hardware. Propone la tríada Explicar (drivers concretos), Actuar (rightsizing, renegociación) y Gobernar (responsable, fecha y guardrails).",
        meaning:
          "Reportar solo '+4.38% de desvío' no sirve para gestionar; hay que descomponer la variación por causa y asignar acciones correctivas sin apagar controles críticos.",
        important: [
          "Puente de variación: Budget ($525k) + Cloud (+18k) + Proveedor (+9k) − Hardware (−4k) = Forecast ($548k).",
          "Flujo de control: Explicar drivers → Actuar (rightsizing/renegociación) → Gobernar con guardrails."
        ],
        tags: ["Control Presupuestario", "Variación", "Forecast"]
      },
      {
        number: 26,
        title: "TCO: Costo Completo del Ciclo de Vida (Valor Presente)",
        summary:
          "Define el TCO a valor presente: TCO VP = C₀ + Σ Cₜ/(1+r)ᵗ − Σ VRₜ/(1+r)ᵗ, cubriendo las 5 fases del ciclo de vida (Adquisición, Implementación, Operación, Cambio/transición y Salida/portabilidad) menos el valor residual. Aclara que el TCO mide costo, no beneficios ni riesgo.",
        meaning:
          "Cuando dos opciones tienen calendarios de pago u horizontes distintos, el TCO debe calcularse en valor presente para ser comparable.",
        important: [
          "Fórmula: TCO VP = C₀ + Σ Cₜ/(1+r)ᵗ − Σ VRₜ/(1+r)ᵗ.",
          "Incluye costos ocultos de cambio/transición y de salida (portabilidad, retiro, borrado).",
          "El TCO no mide beneficios ni riesgo por sí solo."
        ],
        tags: ["TCO", "Ciclo de Vida", "Valor Presente"]
      },
      {
        number: 27,
        title: "Caso TCO: Sistema Interno vs. SaaS (5 Años)",
        summary:
          "Compara en un horizonte de 5 años (US$ mil) Sistema Interno (TCO nominal 565, TCO VP 454.64) frente a SaaS (TCO nominal 575, TCO VP 442.71). Aunque nominalmente el sistema interno parece 10 mil más barato, en valor presente SaaS cuesta 11.93 mil menos.",
        meaning:
          "Demuestra cómo el valor del dinero en el tiempo invierte el ranking de costos: pagar menos al inicio y más después reduce el costo en valor presente.",
        important: [
          "Sistema interno: TCO nominal 565 vs. TCO VP 454.64.",
          "SaaS: TCO nominal 575 vs. TCO VP 442.71 (gana en VP por 11.93 mil).",
          "El momento de los pagos puede invertir la decisión al pasar de nominal a valor presente."
        ],
        tags: ["TCO", "SaaS", "Sistema Interno"]
      },
      {
        number: 28,
        title: "ROI: Rentabilidad Simple y Alcance Correcto",
        summary:
          "Define ROI = (Beneficios totales − Costos totales) / Costos totales × 100. Exige definir el horizonte e incluir CAPEX, OPEX y costos de cambio en el denominador. Advierte que ROI no reconoce el timing de los flujos (no sustituye al VAN) y que un ROI > 0 no garantiza que sea la mejor alternativa.",
        meaning:
          "Es útil para comunicar rentabilidad simple, pero incompleto para decisiones de varios años porque ignora cuándo entra y sale el dinero.",
        important: [
          "ROI = (Beneficios totales − Costos totales) / Costos totales × 100.",
          "El denominador debe incluir CAPEX + OPEX + costos de cambio.",
          "Limitación principal: ignora el valor del dinero en el tiempo; complementar con VAN."
        ],
        tags: ["ROI", "Rentabilidad", "Indicadores"]
      },
      {
        number: 29,
        title: "Caso ROI Corregido: Plataforma de Aprendizaje (3 Años)",
        summary:
          "Calcula el ROI a 3 años (US$ mil): Costos = Inversión inicial (50) + OPEX (5×3 = 15) = 65; Beneficios brutos = Impresión (36) + Viajes/horas (24) + Matrícula/retención (75) = 135. Beneficio neto = 135 − 65 = 70. ROI simple = (70 / 65) × 100 = 107.69%.",
        meaning:
          "Corrige el error frecuente (presente en la versión 2026) de dividir los beneficios brutos entre el costo sin restar los costos totales (incluyendo OPEX).",
        important: [
          "Costos totales = 50 (CAPEX) + 15 (OPEX) = 65; Beneficios brutos = 135.",
          "Beneficio neto = 135 − 65 = 70 → ROI = (70 / 65) × 100 = 107.69%.",
          "Corrección clave: no confundir beneficio bruto (135) con beneficio neto (70)."
        ],
        tags: ["ROI", "Caso Práctico", "Beneficio Neto"]
      },
      {
        number: 30,
        title: "Cuando el ROI no Alcanza: Valor No Financiero y VOI",
        summary:
          "Propone separar el valor en 3 capas sin forzar todo a dinero: (1) Valor monetizado (ahorros/ingresos con evidencia, sin doble conteo), (2) Cuantificado no monetario / VOI (disponibilidad, cumplimiento, resiliencia, experiencia con métrica, línea base, meta y dueño) y (3) Cualitativo trazable.",
        meaning:
          "Proyectos de ciberseguridad o cumplimiento legal rara vez tienen un ROI comercial alto, pero aportan valor crítico que debe medirse con evidencia sin inventar dólares ficticios.",
        important: [
          "3 capas: Monetizado · Cuantificado no monetario (VOI) · Cualitativo trazable.",
          "Nunca sumar puntos cualitativos al ROI como si fueran dinero."
        ],
        tags: ["VOI", "Valor No Financiero", "Beneficios"]
      },
      {
        number: 31,
        title: "VAN: Valor Creado en Moneda de Hoy",
        summary:
          "Presenta la fórmula VAN = −I₀ + Σ FCₜ / (1+r)ᵗ, detallando que FCₜ son flujos de caja incrementales (no utilidades contables) y r refleja el costo de capital y riesgo no modelado en flujos. Si VAN > 0, el proyecto crea valor bajo los supuestos y la tasa aplicada.",
        meaning:
          "Es el criterio principal de decisión financiera porque mide cuánta riqueza neta en moneda de hoy añade la inversión tecnológica.",
        important: [
          "Fórmula: VAN = −I₀ + Σ FCₜ / (1+r)ᵗ.",
          "Usar flujos de caja incrementales, nunca utilidades contables.",
          "Consistencia obligatoria: flujos nominales con tasa nominal; reales con tasa real."
        ],
        tags: ["VAN", "Flujos Descontados", "Valoración"]
      },
      {
        number: 32,
        title: "Caso VAN Corregido: Plataforma Académica",
        summary:
          "Evalúa una inversión inicial I₀ = −40,000 con flujos de 18,000 (año 1, VP 16,363.64), 20,000 (año 2, VP 16,528.93) y 22,000 (año 3, VP 16,528.93) a tasa r = 10%. El VAN resultante es +US$9,421.49 (corrigiendo el cálculo de la edición anterior).",
        meaning:
          "Al ser VAN > 0 (+US$9,421.49), la plataforma académica supera el rendimiento exigido del 10% y crea valor económico.",
        important: [
          "I₀ = −40,000; r = 10%; VP(año 1) = 16,363.64; VP(año 2) = 16,528.93; VP(año 3) = 16,528.93.",
          "VAN exacto = US$9,421.49 > 0 → proyecto rentable bajo los supuestos."
        ],
        tags: ["VAN", "Caso Práctico", "Tasa de Descuento"]
      },
      {
        number: 33,
        title: "TIR y MIRR: Rendimiento Implícito",
        summary:
          "Para el caso de la plataforma académica calcula TIR = 22.48% (tasa que hace VAN = 0) y MIRR = 17.32% (usando tasa de financiación 10% y reinversión 8%). Advierte que la TIR puede tener múltiples soluciones ante cambios de signo y asume reinversión poco realista; ante conflicto con VAN, priorizar VAN.",
        meaning:
          "La MIRR corrige el supuesto optimista de la TIR de que los flujos intermedios se reinvierten a la misma TIR; aun así, el VAN manda cuando hay conflicto.",
        important: [
          "TIR = tasa que hace VAN = 0 (en el caso: 22.48%).",
          "MIRR = usa tasas explícitas de financiación (10%) y reinversión (8%) → 17.32%.",
          "Si TIR y VAN entran en conflicto (escala, horizonte o flujos no convencionales), priorizar VAN."
        ],
        tags: ["TIR", "MIRR", "Rendimiento"]
      },
      {
        number: 34,
        title: "Payback Simple y Payback Descontado",
        summary:
          "Sobre el mismo caso (I₀ = 40,000; flujos 18k/20k/22k; r = 10%), calcula Payback simple = 2.09 años (acumula flujos sin descuento) y Payback descontado = 2.43 años (descuenta al 10%). Recuerda que ambos ignoran los flujos posteriores a la recuperación.",
        meaning:
          "El payback mide liquidez y exposición temporal, no rentabilidad total; el descontado corrige el timing pero sigue ciego a lo que ocurre después de recuperar.",
        important: [
          "Payback simple = 2.09 años (ignora valor del dinero en el tiempo).",
          "Payback descontado = 2.43 años (reconoce timing al 10%, pero ignora flujos posteriores).",
          "Mide liquidez y exposición, no valor total creado."
        ],
        tags: ["Payback", "Payback Descontado", "Liquidez"]
      },
      {
        number: 35,
        title: "Índice de Rentabilidad (PI): Valor Presente por Dólar Invertido",
        summary:
          "Define PI = VP de entradas / I₀. En el caso de la plataforma académica, PI = 49,421.49 / 40,000 = 1.24 (genera US$1.24 de valor presente por cada US$1 invertido). Útil en racionamiento de capital, aunque puede favorecer proyectos pequeños frente a otros de mayor VAN.",
        meaning:
          "Indica eficiencia por dólar invertido cuando el presupuesto es limitado, pero no reemplaza al VAN en proyectos mutuamente excluyentes.",
        important: [
          "PI = VP de entradas / I₀. En el caso: PI = 1.24.",
          "PI > 1 es consistente con VAN > 0.",
          "Útil bajo racionamiento de capital; limitación: favorece proyectos pequeños."
        ],
        tags: ["Índice de Rentabilidad", "PI", "Racionamiento de Capital"]
      },
      {
        number: 36,
        title: "Costo Anual Equivalente (CAE): Comparar Vidas Útiles Distintas",
        summary:
          "Presenta CAE = PV de costos × r / [1 − (1+r)⁻ⁿ] para comparar alternativas de distinta duración. Con r = 10%, Alternativa A (PV 120, 3 años) tiene CAE = 48.25/año frente a Alternativa B (PV 170, 5 años) con CAE = 44.85/año, ganando B por menor costo anual equivalente.",
        meaning:
          "Permite comparar manzanas con manzanas cuando un equipo dura 3 años y otro 5 años, siempre que ambos presten servicio equivalente y puedan repetirse.",
        important: [
          "Fórmula: CAE = PV de costos × r / [1 − (1+r)⁻ⁿ].",
          "Ejemplo: B (CAE 44.85) supera a A (CAE 48.25) pese a tener mayor PV total.",
          "Condición: solo usar si las alternativas prestan servicio equivalente y son repetibles."
        ],
        tags: ["CAE", "Vidas Útiles", "Comparación"]
      },
      {
        number: 37,
        title: "Matriz Comparativa de los 7 Indicadores Financieros",
        summary:
          "Consolida TCO, ROI, VAN, TIR/MIRR, Payback, PI y CAE comparando la pregunta que responden, si incluyen tiempo y valor del dinero, y su limitación principal. Define el conjunto mínimo recomendado: TCO + VAN + riesgo + beneficios, añadiendo ROI y payback para comunicación y liquidez.",
        meaning:
          "Es la tabla resumen definitiva para saber qué indicador elegir en cada situación y qué punto ciego tiene cada uno.",
        important: [
          "Conjunto mínimo recomendado: TCO + VAN + riesgo + beneficios.",
          "ROI y Payback simple NO consideran el valor del dinero en el tiempo.",
          "TCO no mide beneficios; Payback ignora flujos posteriores; PI favorece proyectos pequeños."
        ],
        tags: ["Matriz Comparativa", "Indicadores", "Resumen"]
      },
      {
        number: 38,
        title: "VAN Ajustado por Riesgo: Evitar el Doble Conteo",
        summary:
          "Explica tres formas de incorporar incertidumbre: (1) Ajustar flujos mediante probabilidades y escenarios, (2) Ajustar la tasa solo para riesgo residual coherente (sistemático) y (3) Incluir costos explícitos de mitigación, seguros o contingencia. Prohíbe castigar flujos y subir la tasa por el mismo riesgo.",
        meaning:
          "Castigar el flujo esperado y además subir la tasa de descuento por el mismo riesgo penaliza doblemente el proyecto y distorsiona la decisión.",
        important: [
          "Regla de oro: NO doble contar riesgo (no bajar flujos y subir la tasa por el mismo riesgo).",
          "Mitigaciones, seguros y contingencias van como costo explícito en los flujos.",
          "Referencia: NIST SP 800-30 Rev.1."
        ],
        tags: ["Riesgo", "VAN Ajustado", "Doble Conteo"]
      },
      {
        number: 39,
        title: "Análisis de Sensibilidad (Tornado): Supuestos que Mandan",
        summary:
          "Muestra un gráfico tornado sobre el VAN base del caso interno (69.69 US$ mil) variando una variable a la vez: Beneficios ±20% (−35.18 a 174.55), OPEX ±15% (21.35 a 118.02), CAPEX ±15% (51.69 a 87.69) y Tasa 8%–12% (57.58 a 82.92). Concluye que adopción y beneficios son el driver dominante.",
        meaning:
          "Identifica rápidamente en qué variable hay que concentrar la investigación y gestión: aquí, si los beneficios caen 20%, el proyecto destruye valor.",
        important: [
          "Sensibilidad cambia UNA variable a la vez (ceteris paribus).",
          "Variable dominante en el caso: Beneficios/Adopción (única que vuelve negativo el VAN).",
          "Los rangos deben ser defendibles y tener fuente documentada."
        ],
        tags: ["Sensibilidad", "Tornado", "Riesgo"]
      },
      {
        number: 40,
        title: "Análisis de Escenarios: Combinaciones Coherentes",
        summary:
          "Evalúa tres historias operacionales coherentes para el sistema interno (VAN en US$ mil): Optimista (+170.45: adopción rápida, beneficios +15%, costos controlados), Base (+69.69) y Pesimista (−218.67: retraso de un año, menor adopción, sobrecosto y mayor OPEX).",
        meaning:
          "A diferencia de la sensibilidad, en la realidad las variables se mueven juntas: un retraso suele traer sobrecosto y menor adopción al mismo tiempo.",
        important: [
          "Un escenario combina múltiples variables en una historia operacional coherente.",
          "Caso interno: Optimista +170.45 | Base +69.69 | Pesimista −218.67."
        ],
        tags: ["Escenarios", "VAN", "Incertidumbre"]
      },
      {
        number: 41,
        title: "Simulación Monte Carlo: Una Distribución, No un Único VAN",
        summary:
          "Presenta una simulación de 10,000 iteraciones (distribuciones triangulares, 25% probabilidad de retraso) obteniendo una distribución de VAN: P5 = −142.50, Mediana = +13.54, P95 = +116.24, con P(VAN < 0) = 44.05% y P(VAN > 50) = 31.23%. Advierte validar correlaciones y no confundir precisión matemática con certeza.",
        meaning:
          "Un proyecto con VAN base positivo (+69.69) puede tener 44% de probabilidad de perder dinero cuando se modela el riesgo de retraso e incertidumbre conjunta.",
        important: [
          "Monte Carlo reemplaza un número único por una distribución probabilística.",
          "Resultados clave: P(VAN < 0) = 44.05%, Mediana = 13.54, P5 = −142.50, P95 = 116.24.",
          "Precisión matemática no equivale a certeza; validar correlaciones y supuestos."
        ],
        tags: ["Monte Carlo", "Simulación", "Probabilidad"]
      },
      {
        number: 42,
        title: "Opciones Reales y Stage-Gates: Flexibilidad bajo Incertidumbre",
        summary:
          "Propone invertir por etapas mediante 4 gates: (1) Descubrimiento/PoC, (2) Piloto medido, (3) Escalamiento y (4) Salida o pivote. Cada gate exige evidencia, criterio de avance, inversión máxima y condición de salida.",
        meaning:
          "Cuando la incertidumbre es alta, dividir la inversión en fases acota la pérdida máxima y conserva la opción de ampliar, diferir o abandonar con datos reales.",
        important: [
          "4 etapas: Descubrimiento/PoC → Piloto medido → Escalamiento → Salida/Pivote.",
          "Cada gate exige: evidencia, criterio de avance, inversión máxima y condición de salida.",
          "Más valioso cuando la incertidumbre es alta y la decisión es reversible."
        ],
        tags: ["Opciones Reales", "Stage-Gates", "Gestión de Riesgo"]
      },
      {
        number: 43,
        title: "Benefits Realization Management (PMI): Post Go-Live",
        summary:
          "Describe la cadena de 6 pasos de realización de beneficios (Identificar → Métrica y línea base → Dueño de negocio → Habilitadores → Medir post go-live → Corregir y sostener) bajo 3 condiciones: dueño de negocio, fecha/evidencia y revisión posterior.",
        meaning:
          "El business case no termina cuando se aprueba el presupuesto ni cuando sale a producción el software: los beneficios dependen de procesos y adopción.",
        important: [
          "El beneficio pertenece al negocio, no al proyecto de TI.",
          "3 condiciones: Dueño de negocio, Fecha/evidencia verificable y Revisión post go-live.",
          "Fuente: PMI Benefits Realization Management Framework."
        ],
        tags: ["Benefits Realization", "PMI", "Post Go-Live"]
      },
      {
        number: 44,
        title: "Taxonomía Práctica de Riesgos en Inversiones TI",
        summary:
          "Estructura los riesgos con lógica Causa → Evento → Impacto en 6 categorías: Tecnológico y datos, Seguridad/privacidad, Operación y adopción, Financiero, Proveedor y regulación, y Estratégico. Indica evaluar probabilidad, impacto, exposición y velocidad, respondiendo con evitar, reducir, transferir o aceptar.",
        meaning:
          "Amplía la mirada más allá de fallos técnicos: la falta de adopción, la concentración de proveedor o cambios regulatorios suelen destruir más valor que un bug.",
        important: [
          "Estructura: Causa → Evento → Impacto.",
          "6 categorías: Tecnológico/datos, Seguridad/privacidad, Operación/adopción, Financiero, Proveedor/regulación, Estratégico.",
          "4 respuestas al riesgo: evitar, reducir, transferir o aceptar."
        ],
        tags: ["Riesgos TI", "Taxonomía", "Respuesta al Riesgo"]
      },
      {
        number: 45,
        title: "Valor Monetario Esperado (EMV) y Reserva de Contingencia",
        summary:
          "Calcula la reserva de contingencia usando EMV = Probabilidad × Impacto: Fallo de integración (20% × $40,000 = $8,000), Incidente de ciberseguridad (10% × $80,000 = $8,000) y Retraso de adopción (30% × $25,000 = $7,500), sumando US$23,500 de reserva orientativa.",
        meaning:
          "Da una base cuantitativa y transparente para dimensionar la reserva de contingencia en vez de poner un porcentaje arbitrario, aunque no reemplaza planes de mitigación.",
        important: [
          "Fórmula: EMV = Probabilidad × Impacto.",
          "Suma del caso: $8,000 + $8,000 + $7,500 = US$23,500 de reserva orientativa.",
          "EMV dimensiona reserva, pero no sustituye mitigaciones ni límites."
        ],
        tags: ["EMV", "Reserva de Contingencia", "Riesgo Cuantificado"]
      },
      {
        number: 46,
        title: "Priorización Multicriterio con Umbrales Obligatorios",
        summary:
          "Propone un modelo ponderado de ejemplo (Valor estratégico 25%, Economía/VAN 25%, Riesgo 20%, Urgencia regulatoria 15%, Capacidad/dependencia 15%) usando Puntaje = Σ ponderación × evaluación, precedido por umbrales no negociables de Seguridad, Cumplimiento y Capacidad.",
        meaning:
          "Un proyecto con altísimo VAN pero que viola controles críticos de seguridad o una ley no se 'promedia' en el ranking: queda bloqueado por umbral obligatorio.",
        important: [
          "Fórmula: Puntaje = Σ (ponderación × evaluación).",
          "Umbrales previos no negociables: Seguridad, Cumplimiento y Capacidad.",
          "Regla clave: nunca promediar un incumplimiento crítico."
        ],
        tags: ["Priorización", "Multicriterio", "Portafolio"]
      },
      {
        number: 47,
        title: "Business Case y Dashboard: Decidir y Gobernar",
        summary:
          "Contrasta dos artefactos complementarios: el Business Case sirve para DECIDIR (problema, alternativas, supuestos, costos, beneficios, métricas, riesgos y recomendación condicionada) y el Dashboard sirve para GOBERNAR (presupuesto vs. forecast, TCO, beneficios realizados, VAN actualizado y acciones pendientes).",
        meaning:
          "El business case aprueba la inversión al inicio y el dashboard asegura que durante la ejecución y operación se cumplan los supuestos y beneficios prometidos.",
        important: [
          "Business Case = artefacto para DECIDIR.",
          "Dashboard = artefacto para GOBERNAR durante toda la vida de la inversión.",
          "Mantener trazabilidad continua a supuestos, responsables y decisiones."
        ],
        tags: ["Business Case", "Dashboard", "Gobierno"]
      },
      {
        number: 48,
        title: "Actividad Integradora: Sistema Interno vs. SaaS (5 Años, 10%)",
        summary:
          "Plantea comparar a 5 años (US$ mil, tasa 10%): Sistema Interno (Año 0: 120; OPEX 85/año; retiro año 5: 20; beneficios 70/140/160/170/175) frente a SaaS (Año 0: 45; OPEX 100/año; salida año 5: 30; beneficios 120/155/165/170/175). Pide calcular TCO nominal/VP, ROI, VAN, TIR e identificar riesgos de portabilidad, SLA e integración.",
        meaning:
          "Integra todas las herramientas del tema en un dilema real de arquitectura y finanzas: menor costo inicial y beneficios más rápidos (SaaS) vs. menor OPEX anual (Interno).",
        important: [
          "Interno: I₀ = 120, OPEX = 85/año, retiro = 20; SaaS: I₀ = 45, OPEX = 100/año, salida = 30.",
          "Preguntas clave: ¿qué opción gana en cada métrica?, ¿qué supuesto explica el conflicto?, ¿qué pedirías antes de aprobar?"
        ],
        tags: ["Actividad", "Caso Integrado", "SaaS vs Interno"]
      },
      {
        number: 49,
        title: "Solución del Caso Integrado y Recomendación Condicionada",
        summary:
          "Muestra resultados contrastantes: Sistema Interno (TCO nom 565, TCO VP 454.64, ROI 44.25%, VAN 69.69, TIR 24.81%) vs. SaaS (TCO nom 575, TCO VP 442.71, ROI 36.52%, VAN 143.22, TIR 85.34%). Recomienda SaaS de forma condicionada a portabilidad, seguridad, integración, SLA, contrato de salida, métricas de adopción y revisión a 12 meses.",
        meaning:
          "Ejemplifica por qué una sola métrica engaña: el sistema interno gana en TCO nominal y ROI simple, pero SaaS duplica el VAN porque captura valor antes y exige menos capital inicial.",
        important: [
          "Interno gana en TCO nominal (565 vs 575) y ROI (44.25% vs 36.52%).",
          "SaaS gana claramente en TCO VP (442.71 vs 454.64), VAN (143.22 vs 69.69) y TIR (85.34% vs 24.81%).",
          "Una buena decisión es condicionada: incluye cláusula de salida, SLA, seguridad y revisión a 12 meses."
        ],
        tags: ["Solución", "VAN vs ROI", "Recomendación Condicionada"]
      },
      {
        number: 50,
        title: "Checklist de una Decisión Defendible y Fuentes",
        summary:
          "Resume los 4 pilares de una recomendación sólida: (1) Modelo y supuestos (frontera, horizonte, escenario base, flujos incrementales), (2) Economía y valor (TCO completo, VAN y métricas complementarias), (3) Incertidumbre y riesgo (sensibilidad, escenarios, reserva) y (4) Realización y gobierno (beneficios con dueño y seguimiento). Lista las fuentes internacionales del tema.",
        meaning:
          "Cierra con tres principios memorables: costo no es valor, los supuestos visibles superan la falsa precisión y el beneficio se mide después de implementar.",
        important: [
          "4 pilares: Modelo/Supuestos · Economía/Valor · Incertidumbre/Riesgo · Realización/Gobierno.",
          "3 principios de cierre: Costo no es valor; Supuestos visibles > falsa precisión; El beneficio se mide post-implementación.",
          "Fuentes: ISO/IEC 38500:2024, COBIT 2019, FinOps 2025, TBM, NIST SP 800-30, PMI BRM, AWS/Azure/GCP, CFI."
        ],
        tags: ["Checklist", "Cierre", "Fuentes"]
      }
    ]
  },
  {
    id: "tema-12-2026",
    title: "Tema 12 (2026) — Gestión Financiera de TI (Versión Base URP)",
    file: "01_ppts/Tema_12_2026.pdf",
    badge: "52 slides",
    description:
      "Versión expositiva base del curso sobre Gestión Financiera de TI: importancia financiera de TI, comparativa Centro de Costos vs. Centro de Valor, Gobierno de TI, costos por entorno (cloud, infraestructura, desarrollo, soporte), costos fijos/variables/semivariables, cálculo de costo total y precio, 5 estrategias clásicas de reducción de costos, presupuesto OPEX/CAPEX y ciclo anual, TCO, ROI, VAN, PRI (Payback), análisis cualitativo de riesgos, herramientas de evaluación (Matriz 2x2, Business Case, Dashboard) y actividad práctica a 3 años.",
    versionNotes:
      "Versión base original (52 slides) frente al rediseño 2026-II (50 slides). Diferencias clave: (1) Contiene desarrollo descriptivo más extenso en fundamentos (slides 3–12), gestión de costos por entorno (slides 13–15), 5 estrategias clásicas de reducción de costos —virtualización, nube, RPA, outsourcing, software libre— (slides 22–26), 9 categorías detalladas de presupuesto (slide 31), test de opción múltiple (slide 27), ejemplo TCO de servidor ($23,500, slide 36), ejemplo PRI ($20,000, slide 43), matriz cualitativa de 7 riesgos (slide 47), Matriz 2x2 Valor vs. Costo (slide 48) y actividad comparativa simple a 3 años sin descuento donde gana el sistema interno (slides 51–52). (2) NO incluye los temas avanzados agregados en 2026-II: FinOps 2025, TBM/showback/chargeback, economía unitaria, costos escalonados, punto de equilibrio, Run/Grow/Transform, rolling forecast, VOI, TIR/MIRR, Payback descontado, PI, CAE, sensibilidad/escenarios/Monte Carlo, opciones reales, Benefits Realization (PMI), EMV ni priorización multicriterio ponderada. (3) Atención a imprecisiones corregidas en 2026-II: en slide 7 cita EDM03 para beneficios y BAI10 para proveedores (en COBIT 2019 correcto son EDM02 y APO10); en slides 19, 21 y 27 aplica markup (× 1+m) llamándolo margen; y en slide 38 usa beneficio bruto ($45k) como beneficio neto del ROI.",
    slides: [
      {
        number: 1,
        title: "Portada — Gestión Financiera de TI (URP)",
        summary:
          "Portada institucional de la Facultad de Ingeniería de la Universidad Ricardo Palma (URP) que introduce la sesión sobre Gestión Financiera de TI.",
        meaning:
          "Abre el tema enfocando la administración económica de los recursos tecnológicos dentro de la gerencia de TI.",
        important: [
          "Tema central: Gestión Financiera de TI en el contexto de ingeniería y dirección estratégica."
        ],
        tags: ["Portada", "Gestión Financiera TI"]
      },
      {
        number: 2,
        title: "Objetivos de Aprendizaje",
        summary:
          "Establece 4 objetivos: comprender los elementos clave de la gestión financiera de TI, elaborar un presupuesto básico de TI, calcular TCO y ROI en un proyecto tecnológico, y evaluar inversiones en TI con enfoque de valor para el negocio.",
        meaning:
          "Define las competencias prácticas esperadas al terminar la clase: presupuestar, costear y justificar inversiones tecnológicas.",
        important: [
          "4 metas: elementos clave, presupuesto básico, cálculo de TCO y ROI, y evaluación de inversiones con enfoque de valor."
        ],
        tags: ["Objetivos", "TCO", "ROI", "Presupuesto"]
      },
      {
        number: 3,
        title: "Introducción: ¿Por qué es Importante la Gestión Financiera de TI?",
        summary:
          "Explica que gestionar financieramente TI no es solo controlar gastos, sino asegurar inversiones estratégicas que impulsen competitividad. Enumera 7 razones clave: (1) Optimización del presupuesto, (2) Alineación con negocio, (3) Medición del ROI, (4) Control y reducción de costos, (5) Reducción de riesgos financieros, (6) Cumplimiento normativo/auditorías y (7) Soporte a la toma de decisiones.",
        meaning:
          "Convierte la tecnología de un gasto técnico opaco en una inversión medible y defendible ante la dirección.",
        important: [
          "7 razones clave: presupuesto, alineación, ROI, control de costos, riesgos financieros, cumplimiento/auditorías y soporte a decisiones.",
          "No es solo control de gastos, sino garantizar valor y competitividad."
        ],
        tags: ["Introducción", "Valor", "Importancia"]
      },
      {
        number: 4,
        title: "TI como Centro de Costos vs. TI como Habilitador de Valor",
        summary:
          "Describe el enfoque tradicional de TI como Centro de Costos (reactiva, soporte operativo, foco en reducir gastos y eficiencia operativa, baja participación estratégica) frente al enfoque moderno como Habilitador de Valor (proactiva, estratégica, impulsa transformación digital, automatización y analítica, medida por ROI y KPIs de impacto).",
        meaning:
          "Muestra la evolución madura del área de TI: dejar de ser solo 'los que arreglan redes y correos' para convertirse en socios que transforman el negocio.",
        important: [
          "Centro de Costos: reactiva, soporte, medida por eficiencia y control de gasto.",
          "Habilitador de Valor: proactiva, estratégica, medida por ROI y KPIs de impacto en el negocio."
        ],
        tags: ["Centro de Costos", "Habilitador de Valor", "Estrategia"]
      },
      {
        number: 5,
        title: "Tabla Comparativa: Centro de Costos vs. Habilitador de Valor",
        summary:
          "Sintetiza 6 dimensiones comparativas: Rol de TI (soporte operativo vs. estrategia e innovación), Enfoque (control de gastos vs. generación de valor), Participación estratégica (baja vs. alta), Medición (presupuesto/ahorro vs. ROI/KPIs de negocio), Visión ('TI sirve al negocio' vs. 'TI transforma el negocio') y Ejemplo típico (mantenimiento vs. transformación digital).",
        meaning:
          "Cuadro de referencia rápida muy frecuente en preguntas comparativas de examen.",
        important: [
          "Visión clave: 'TI sirve al negocio' (centro de costos) vs. 'TI transforma el negocio' (habilitador de valor).",
          "Medición: presupuesto y ahorro vs. ROI y KPIs de negocio."
        ],
        tags: ["Comparativa", "Centro de Costos", "Habilitador de Valor"]
      },
      {
        number: 6,
        title: "Gestión Financiera de TI, Gobierno de TI y Toma de Decisiones",
        summary:
          "Vincula la gestión financiera como pilar del Gobierno de TI (COBIT, ISO/IEC 38500) aportando alineación estratégica, asignación objetiva de recursos y transparencia. Detalla su impacto en decisiones estratégicas (en qué invertir, cloud vs. on-premise, continuar o cancelar proyectos, tercerizar, TCO/ROI) brindando evidencia cuantitativa para trade-offs.",
        meaning:
          "Sin datos financieros sólidos, el Gobierno de TI no puede priorizar proyectos ni decidir con objetividad entre innovación y control de gasto.",
        important: [
          "3 aportes al Gobierno de TI: alineación estratégica, asignación de recursos y transparencia/rendición de cuentas.",
          "Brinda evidencia cuantitativa para trade-offs entre innovación y control de costos."
        ],
        tags: ["Gobierno TI", "Decisiones", "COBIT", "ISO 38500"]
      },
      {
        number: 7,
        title: "Integración en el Ciclo de Gobernanza (COBIT 2019)",
        summary:
          "Vincula la gestión financiera de TI con dominios de COBIT 2019 citados en la lámina (EDM03, APO06, BAI10) para implementar presupuestos alineados a portafolios, evaluación por indicadores financieros/de valor y monitoreo de beneficios. Concluye que la gestión financiera es herramienta habilitadora del Gobierno de TI.",
        meaning:
          "Muestra cómo los marcos de gobierno traducen las finanzas en políticas de portafolio y control de beneficios. (Nota: en la versión 2026-II se precisa que en COBIT 2019 EDM02 es beneficios, EDM03 es riesgo y APO10 es proveedores, mientras BAI10 es configuración).",
        important: [
          "APO06 gestiona presupuesto y costos de TI.",
          "Ojo en examen: esta lámina cita EDM03 para beneficios y BAI10 para proveedores, pero en COBIT 2019 oficial (y versión 2026-II) son EDM02 (beneficios) y APO10 (proveedores)."
        ],
        tags: ["COBIT 2019", "Gobernanza", "APO06"]
      },
      {
        number: 8,
        title: "Análisis y Gestión de Costos en TI — Objetivos",
        summary:
          "Introduce el bloque de gestión de costos en TI y plantea 4 objetivos: distinguir costos fijos, variables y semivariables; comprender la determinación de costo total y precio; analizar estrategias de reducción de costos sin comprometer calidad; y aplicar estos conceptos a decisiones de proyectos.",
        meaning:
          "Abre la sección operativa de costeo: antes de evaluar ROI o VAN hay que entender de qué está compuesto el gasto tecnológico.",
        important: [
          "4 focos del bloque: clasificación de costos, costo total y precio, reducción sin pérdida de calidad y aplicación a decisiones."
        ],
        tags: ["Costos TI", "Objetivos"]
      },
      {
        number: 9,
        title: "Importancia de Conocer los Costos en TI (6 Razones)",
        summary:
          "Detalla 6 beneficios de dominar los costos TI: (1) Decisiones basadas en valor (on-premise vs. cloud, interno vs. SaaS), (2) Planificar y controlar presupuestos identificando costos ocultos, (3) Mejorar transparencia y credibilidad de TI, (4) Medir eficiencia y detectar desperdicios como licencias sin uso, (5) Priorizar inversiones por impacto vs. costo y (6) Reducir riesgos financieros y responder a auditorías.",
        meaning:
          "Conocer los costos ocultos (mantenimiento, soporte, formación, actualizaciones) evita que un proyecto aparentemente barato termine quebrando el presupuesto.",
        important: [
          "6 razones: decisiones por valor, control presupuestal/costos ocultos, transparencia, eficiencia del gasto, priorización y reducción de riesgos.",
          "Identificar costos ocultos y licencias sin uso es clave para la eficiencia."
        ],
        tags: ["Costos TI", "Costos Ocultos", "Eficiencia"]
      },
      {
        number: 10,
        title: "Profundización: TI como Centro de Costos y sus Riesgos",
        summary:
          "Profundiza en el modelo de TI como centro de costos: unidad de soporte sin impacto directo en ingresos, presupuesto reducido al mínimo y proyectos priorizados por necesidad operativa. Advierte 3 riesgos principales: falta de innovación, poca alineación estratégica y baja visibilidad del valor real aportado.",
        meaning:
          "Recortar TI al mínimo puede parecer un ahorro de corto plazo, pero expone a la empresa a quedarse tecnológicamente rezagada.",
        important: [
          "3 riesgos del enfoque Centro de Costos: falta de innovación, poca alineación con el negocio y baja visibilidad del valor real."
        ],
        tags: ["Centro de Costos", "Riesgos"]
      },
      {
        number: 11,
        title: "Profundización: TI como Centro de Valor y sus Beneficios",
        summary:
          "Detalla el enfoque de TI como Centro de Valor (habilitador estratégico): inversor capaz de transformar procesos, mejorar experiencia del cliente y aumentar ingresos. Destaca 3 beneficios: fomenta la innovación tecnológica, mejora competitividad/eficiencia y genera ventajas sostenibles en el mercado.",
        meaning:
          "Posiciona al área de TI en la mesa directiva desde la planeación para crear ventajas competitivas sostenibles.",
        important: [
          "Métricas de desempeño: ROI, VAN, satisfacción del cliente e impacto en ingresos.",
          "3 beneficios: innovación, competitividad/eficiencia y ventajas sostenibles."
        ],
        tags: ["Centro de Valor", "Innovación", "Competitividad"]
      },
      {
        number: 12,
        title: "Comparación Detallada: Centro de Costos vs. Centro de Valor",
        summary:
          "Resume en una matriz 6 criterios: Rol (soporte operativo vs. socio estratégico), Objetivo principal (minimizar costos vs. maximizar impacto y retorno), Métrica clave (ahorro/eficiencia vs. ROI/VAN/satisfacción), Iniciativas típicas (mantenimiento vs. transformación digital/IA), Participación estratégica (limitada/reactiva vs. activa) y Percepción ('gasto necesario' vs. 'inversión estratégica').",
        meaning:
          "Concluye que evolucionar a centro de valor requiere alinear TI con el negocio, usar métricas de valor y adoptar un Gobierno de TI maduro.",
        important: [
          "Percepción del negocio: 'Gasto necesario' (centro de costos) vs. 'Inversión estratégica' (centro de valor).",
          "Claves de transición: alineación, métricas de valor, gestión de inversiones y Gobierno de TI maduro."
        ],
        tags: ["Comparativa", "Centro de Valor", "Gobierno TI"]
      },
      {
        number: 13,
        title: "Gestión de Costos en Distintos Entornos (1/2): Cloud e Infraestructura",
        summary:
          "Aplica gestión de costos a (1) Cloud (IaaS/PaaS/SaaS): herramientas de monitoreo (AWS Cost Explorer, Azure Cost Management, GCP Billing), autoscaling, apagado programado, modelos de pago (On-demand, Reservado, Spot) y eliminar recursos infrautilizados; y (2) Infraestructura: análisis de TCO, vida útil, comparación on-premise vs. cloud y consolidación/virtualización/hiperconvergencia.",
        meaning:
          "En cloud el reto es pagar solo por lo que se usa eligiendo bien entre On-demand, Reservado y Spot; en infraestructura física el reto es consolidar y controlar el TCO completo.",
        important: [
          "Modelos de pago cloud: On-demand (flexible, más caro), Reservado (compromiso, más barato), Spot (muy económico, riesgo de interrupción).",
          "Infraestructura: TCO, vida útil, virtualización e hiperconvergencia."
        ],
        tags: ["Cloud", "Infraestructura", "Modelos de Pago"]
      },
      {
        number: 14,
        title: "Gestión de Costos en Distintos Entornos (2/2): Desarrollo y Soporte",
        summary:
          "Aplica gestión de costos a (3) Desarrollo de Software: costeo por ciclo de vida, control de scope creep (ágil/PMBOK), outsourcing estratégico, plataformas low-code/no-code y gestión de licencias dev; y (4) Soporte Técnico: automatización de tickets/chatbots, niveles N1/N2/N3, outsourcing de mesa de ayuda, SLAs/KPIs y herramientas ITSM (ServiceNow, Freshservice, GLPI).",
        meaning:
          "En software el gran enemigo del presupuesto es el crecimiento descontrolado del alcance (scope creep); en soporte es resolver tareas simples con personal costoso en vez de automatizar o escalar por niveles.",
        important: [
          "Desarrollo: controlar scope creep, usar low-code/no-code y estimación por ciclo de vida.",
          "Soporte: niveles N1/N2/N3, automatización/chatbots, SLAs y herramientas ITSM."
        ],
        tags: ["Desarrollo de Software", "Soporte Técnico", "ITSM"]
      },
      {
        number: 15,
        title: "Tabla Resumen Comparativa por Entorno TI",
        summary:
          "Consolida en una tabla las herramientas/estrategias y objetivos de gestión de costos para Cloud (cost tools, apagado automático, rightsizing → pagar solo lo necesario), Infraestructura (TCO, virtualización → planificar renovación), Desarrollo (ágil, outsourcing, low-code, control de alcance → reducir tiempos/errores) y Soporte (niveles, automatización, SLAs → mayor productividad).",
        meaning:
          "Resumen ejecutivo ideal para repasar rápidamente qué estrategia corresponde a cada área operativa de TI.",
        important: [
          "Cloud = rightsizing y apagado automático; Infraestructura = TCO y virtualización; Desarrollo = control de alcance y low-code; Soporte = niveles y automatización."
        ],
        tags: ["Resumen", "Entornos TI", "Estrategias"]
      },
      {
        number: 16,
        title: "Costos Fijos, Variables y Semivariables en TI",
        summary:
          "Define las tres categorías básicas según comportamiento frente al uso: Fijo (constante y predecible, ej. alquiler de data center o salarios), Variable (escala directamente con el uso, ej. pago por uso en nube o energía de servidores) y Semivariable (parte fija + parte variable, ej. plan con cuota base más excedente).",
        meaning:
          "Distinguir cómo se comporta cada gasto permite predecir cómo crecerá el presupuesto cuando aumenten los usuarios o transacciones.",
        important: [
          "Fijo = constante; Variable = proporcional al uso; Semivariable = cuota fija base + parte variable por uso."
        ],
        tags: ["Costos Fijos", "Costos Variables", "Semivariables"]
      },
      {
        number: 17,
        title: "Ejemplos e Importancia de Costos Fijos, Variables y Semivariables",
        summary:
          "Detalla ejemplos concretos e importancia de cada tipo: Fijos (sueldos internos, licencias anuales SAP/antivirus, data center on-premise, seguros → facilitan presupuestar pero son compromisos ineludibles), Variables (cloud por uso, soporte por ticket, energía, freelance → dan flexibilidad pero requieren monitoreo) y Semivariables (soporte con tarifa base + horas extra, cloud con mínimo garantizado + exceso → comunes en suscripciones).",
        meaning:
          "Ayuda a clasificar correctamente partidas reales de TI en casos y preguntas tipo test.",
        important: [
          "Fijos = compromisos ineludibles (sueldos, licencia anual antivirus/SAP).",
          "Variables = flexibilidad con riesgo de sobrecosto (cloud por uso, tickets).",
          "Semivariables = requieren control activo del umbral variable."
        ],
        tags: ["Ejemplos de Costos", "Clasificación"]
      },
      {
        number: 18,
        title: "Cálculo del Costo Total (CT) y sus 6 Componentes",
        summary:
          "Define el Costo Total como la suma de todos los costos de producción, desarrollo, mantenimiento y entrega de un servicio TI, listando 6 componentes: Fijos, Variables, Directos (asignados directamente al servicio), Indirectos (apoyan el proceso: seguridad, administración), Semivariables y Costos ocultos o de oportunidad (riesgo, tiempo, formación, pérdida de productividad).",
        meaning:
          "Muestra todos los tipos de desembolsos e impactos que deben considerarse para no subestimar el costo real de una solución TI.",
        important: [
          "Incluye costos visibles (fijos, variables, directos) e invisibles/de apoyo (indirectos, ocultos y de oportunidad).",
          "Base para presupuestos, fijación de precios y análisis de rentabilidad."
        ],
        tags: ["Costo Total", "Costos Ocultos", "Costos Indirectos"]
      },
      {
        number: 19,
        title: "Fórmula General del Costo Total y Caso de Hosting",
        summary:
          "Presenta CT = Costos Fijos + Costos Variables (y CT = Costo unitario × Volumen + Costos indirectos). Resuelve un ejemplo de hosting mensual: Fijos = sueldo $2,000 + servidor $500 + licencias $300 ($2,800); Variables = electricidad $100 + ancho de banda $200 ($300); CT = $3,100. Con 30% sobre costo calcula Precio = 3,100 × 1.30 = $4,030.",
        meaning:
          "Ejemplifica el cálculo paso a paso del costo total mensual. (Nota de examen: la fórmula 3,100 × 1.30 corresponde estrictamente a un markup de 30% sobre costo; en la versión 2026-II se distingue del margen bruto real sobre precio).",
        important: [
          "CT = Costos Fijos + Costos Variables ($2,800 + $300 = $3,100).",
          "Precio calculado en lámina: 3,100 × 1.30 = $4,030 (método costo + markup 30%)."
        ],
        tags: ["Fórmula CT", "Ejemplo Hosting", "Precio"]
      },
      {
        number: 20,
        title: "Determinación del Precio y 4 Métodos Comunes en TI",
        summary:
          "Explica que fijar precio depende del costo total, valor percibido, mercado y objetivos financieros. Presenta 4 métodos: (1) Costo + margen/markup, (2) Basado en el valor percibido por el cliente, (3) Precios del mercado/competencia y (4) Precio dinámico o escalonado (por usuarios, almacenamiento o volumen).",
        meaning:
          "En software y servicios digitales el costo marginal suele ser bajo, por lo que fijar precios por valor percibido o por tramos escalonados suele ser más rentable que solo sumar un porcentaje al costo.",
        important: [
          "4 métodos: Costo + margen (markup), Basado en valor, Competencia/mercado y Dinámico/escalonado.",
          "Un software crítico puede cobrarse por el valor que genera aunque su costo de desarrollo haya sido menor."
        ],
        tags: ["Fijación de Precios", "Markup", "Valor Percibido"]
      },
      {
        number: 21,
        title: "Ejemplo Aplicado: Sistema Web Universitario (Costo vs. Valor)",
        summary:
          "Calcula el CT de un sistema web universitario: Fijos (2 desarrolladores × 3 meses = $12,000) + Variables (hosting cloud = $1,200) + Indirectos ($1,800) = $15,000. Compara dos precios: Opción 1 (Costo + 30%) = $15,000 × 1.30 = $19,500; Opción 2 (Basado en valor, pues ahorra $10,000/año) = $25,000 recuperable en 2.5 años.",
        meaning:
          "Demuestra cómo vender por valor generado ($25,000) puede capturar mayor rentabilidad que vender por costo más porcentaje ($19,500) siendo igualmente atractivo para el cliente.",
        important: [
          "CT Total = $12,000 + $1,200 + $1,800 = $15,000.",
          "Opción Costo + 30% = $19,500 vs. Opción Basada en valor = $25,000 (ahorro cliente $10,000/año → retorno en 2.5 años)."
        ],
        tags: ["Caso Práctico", "Precio por Valor", "Costo Total"]
      },
      {
        number: 22,
        title: "Reducción de Costos en TI: Enfoque Estratégico",
        summary:
          "Aclara que reducir costos en TI no es recortar sin análisis, sino optimizar recursos, procesos y tecnologías sin afectar calidad ni innovación. Plantea 4 objetivos: minimizar gastos operativos y de capital, mejorar eficiencia de recursos, aumentar agilidad operativa y reorientar el presupuesto hacia proyectos de mayor valor agregado.",
        meaning:
          "El propósito final de ahorrar en operación es liberar fondos para invertir en innovación y proyectos estratégicos.",
        important: [
          "No es recorte ciego: es optimización sin sacrificar calidad ni innovación.",
          "Objetivo estratégico: reorientar ahorros hacia iniciativas de mayor valor agregado."
        ],
        tags: ["Reducción de Costos", "Optimización"]
      },
      {
        number: 23,
        title: "Estrategias de Reducción de Costos (1 y 2): Virtualización y Nube",
        summary:
          "Detalla las dos primeras estrategias: (1) Virtualización de servidores (VMware, Hyper-V, Proxmox para consolidar 10 servidores físicos en 2, reduciendo hardware, energía y espacio) y (2) Migración a la nube (SaaS, IaaS, PaaS para pagar por uso, ganar escalabilidad y transformar CapEx en OpEx).",
        meaning:
          "Son las dos palancas clásicas de infraestructura: primero consolidar servidores físicos y luego mover cargas a pago por uso en la nube.",
        important: [
          "Virtualización: consolida múltiples entornos en menos hardware (menor energía, espacio y mantenimiento).",
          "Migración a la nube (SaaS/IaaS/PaaS): reduce costos fijos y transforma CapEx en OpEx."
        ],
        tags: ["Virtualización", "Migración Cloud", "Reducción de Costos"]
      },
      {
        number: 24,
        title: "Estrategias de Reducción de Costos (3 y 4): RPA y Outsourcing",
        summary:
          "Detalla las estrategias 3 y 4: (3) Automatización de tareas repetitivas / RPA (UiPath, Blue Prism, Power Automate, Python) para reducir errores humanos, acelerar ejecución y ahorrar horas-hombre; y (4) Outsourcing de soporte técnico (N1 o especializado) para lograr cobertura 24/7 y reducir nómina, formación y rotación.",
        meaning:
          "Atacan directamente los costos laborales operativos: automatizar lo repetitivo y tercerizar lo que un especialista ofrece 24/7 a menor costo.",
        important: [
          "RPA: reduce horas-hombre y errores humanos, liberando talento para tareas de mayor valor.",
          "Outsourcing de soporte: acceso a experiencia especializada y 24/7 reduciendo nómina y rotación."
        ],
        tags: ["RPA", "Automatización", "Outsourcing"]
      },
      {
        number: 25,
        title: "Estrategia de Reducción de Costos (5): Licencias y Software Libre",
        summary:
          "Explica la quinta estrategia: Consolidación de licencias (unificar contratos, eliminar duplicidades y negociar descuentos por volumen) y adopción de Software Libre / código abierto cuando sea viable (LibreOffice, Linux, GIMP), logrando ahorros anuales significativos y mayor personalización.",
        meaning:
          "En organizaciones con cientos o miles de usuarios, auditar licencias ociosas y usar alternativas open source genera ahorros rápidos con muy baja inversión inicial.",
        important: [
          "Consolidación: eliminar licencias duplicadas/sin uso y negociar descuentos.",
          "Software libre (Linux, LibreOffice, GIMP): ahorros significativos en organizaciones con muchos usuarios."
        ],
        tags: ["Licencias", "Software Libre", "Open Source"]
      },
      {
        number: 26,
        title: "Comparación de las 5 Estrategias de Reducción y Consideraciones",
        summary:
          "Compara las 5 estrategias por tipo de ahorro, inversión inicial y ahorro estimado (destacando baja inversión en outsourcing y licencias/software libre, y media/alta en RPA). Enumera 4 consideraciones previas: evaluar TCO antes/después, analizar riesgos (seguridad/dependencia), capacitar al personal y medir con KPIs claros.",
        meaning:
          "Ninguna estrategia sirve para todas las empresas por igual; antes de aplicarla hay que validar el TCO completo y el riesgo de dependencia o resistencia al cambio.",
        important: [
          "4 requisitos antes de aplicar cualquier estrategia: evaluar TCO antes/después, análisis de riesgos, capacitación/aceptación y KPIs de ahorro y desempeño.",
          "Menor inversión inicial: Outsourcing y Consolidación/Software libre; mayor inversión inicial: RPA."
        ],
        tags: ["Comparación", "Estrategias", "KPIs"]
      },
      {
        number: 27,
        title: "Preguntas Tipo Test: Costos y Precio",
        summary:
          "Presenta 3 preguntas de autoevaluación: (1) ¿Cuál es un costo fijo? → c) Licencia anual de antivirus; (2) ¿Un costo semivariable tiene...? → b) Parte fija y parte variable; (3) Si CT = $1,000 y se quiere 25%, opciones $1,025 / $1,100 / $1,250 / $1,500 (clave esperada en esta versión: c) $1,250 usando markup).",
        meaning:
          "Valida la comprensión básica de clasificación de costos. (Atención: en la versión 2026-II slide 18 se corrige la pregunta 3 demostrando que 25% de margen real sobre precio es $1,333.33 y no $1,250).",
        important: [
          "P1: Licencia anual de antivirus = costo fijo.",
          "P2: Semivariable = parte fija + parte variable.",
          "P3: En versión 2026 la respuesta marcada es $1,250 (1,000×1.25 = markup); en versión 2026-II se corrige a $1,333.33 (margen real)."
        ],
        tags: ["Test", "Autoevaluación", "Costos"]
      },
      {
        number: 28,
        title: "Presupuesto de TI: Definición, OPEX y CAPEX",
        summary:
          "Define el presupuesto de TI como la proyección de gastos e inversiones alineados a objetivos estratégicos. Distingue sus dos grandes bloques: OPEX (gastos operativos: mantenimiento, cloud, licencias, sueldos, soporte, outsourcing) y CAPEX (gastos de capital: compra de hardware, adquisición/desarrollo de software, ERP/CRM/BI, transformación digital y capacitación en nuevas tecnologías).",
        meaning:
          "Introduce la estructura base de todo presupuesto tecnológico separando el gasto operativo corriente de la inversión en activos de largo plazo.",
        important: [
          "OPEX = gastos operativos recurrentes (sueldos, soporte, cloud, licencias, mantenimiento).",
          "CAPEX = gastos de capital / inversión (hardware, desarrollo/adquisición de sistemas, transformación digital)."
        ],
        tags: ["Presupuesto TI", "OPEX", "CAPEX"]
      },
      {
        number: 29,
        title: "Importancia del Presupuesto de TI (5 Razones)",
        summary:
          "Detalla 5 razones por las que el presupuesto de TI es una herramienta estratégica: Alineación estratégica, Control y transparencia, Priorizar proyectos, Medir desempeño (base para evaluar ROI/valor) y Apoyo a decisiones ejecutivas y Gobierno de TI.",
        meaning:
          "El presupuesto no es un trámite burocrático anual, sino el mecanismo que garantiza que cada dólar invertido en TI aporte valor real.",
        important: [
          "5 pilares: Alineación estratégica, Control/transparencia, Priorización, Medición de desempeño y Apoyo a decisiones."
        ],
        tags: ["Presupuesto TI", "Estrategia", "Gobierno"]
      },
      {
        number: 30,
        title: "Presupuesto Operativo (OPEX) vs. Presupuesto de Inversión (CAPEX)",
        summary:
          "Compara OPEX y CAPEX en 8 aspectos: definición, horizonte (corto vs. largo plazo), contabilización (gasto directo vs. activo depreciable), objetivo (mantener operación vs. adquirir/mejorar activos), ejemplos, nivel de aprobación (menor vs. ejecutiva/directorio), relación con ROI (difícil medir directo vs. evaluado con ROI/TCO/VAN) e impacto estratégico (sostiene operación vs. impulsa transformación).",
        meaning:
          "Tabla clave para diferenciar claramente ambos presupuestos: OPEX garantiza continuidad diaria y CAPEX impulsa crecimiento y transformación.",
        important: [
          "OPEX: corto plazo, gasto directo, sostiene operación (ej. pago mensual Microsoft 365 y AWS).",
          "CAPEX: largo plazo, activo que se deprecia, requiere aprobación directiva y se evalúa con ROI/TCO/VAN (ej. nuevo sistema BI)."
        ],
        tags: ["OPEX", "CAPEX", "Comparativa"]
      },
      {
        number: 31,
        title: "9 Elementos Típicos del Presupuesto de TI",
        summary:
          "Desglosa 9 categorías completas con subcategorías y ejemplos: (1) Infraestructura, (2) Software, (3) Personal de TI, (4) Mantenimiento y soporte, (5) Servicios en la nube, (6) Proyectos e innovación, (7) Seguridad TI (firewalls, SIEM, ISO 27001, MFA), (8) Comunicaciones (telefonía IP, Zoom/Teams) y (9) Contingencia y continuidad (DRP, backups externos, generadores).",
        meaning:
          "Sirve como checklist completo al armar un presupuesto real para no olvidar partidas críticas como ciberseguridad, comunicaciones o recuperación ante desastres (DRP).",
        important: [
          "9 categorías: Infraestructura, Software, Personal, Mantenimiento/soporte, Cloud, Proyectos/innovación, Seguridad TI, Comunicaciones y Contingencia/continuidad (DRP)."
        ],
        tags: ["Categorías Presupuesto", "Seguridad TI", "DRP"]
      },
      {
        number: 32,
        title: "Ciclo Presupuestario Anual de TI (7 Etapas)",
        summary:
          "Define las 7 etapas del ciclo presupuestario anual: (1) Planificación estratégica TI, (2) Elaboración del presupuesto (OPEX/CAPEX), (3) Revisión y validación, (4) Aprobación presupuestaria por alta dirección/finanzas, (5) Ejecución y control, (6) Monitoreo y seguimiento (informes trimestrales y KPIs) y (7) Revisión y retroalimentación (lecciones aprendidas e informe de cierre).",
        meaning:
          "Muestra que presupuestar es un proceso continuo de todo el año que cierra con lecciones aprendidas para mejorar el siguiente ejercicio.",
        important: [
          "7 etapas en orden: Planificación → Elaboración → Revisión/validación → Aprobación → Ejecución → Monitoreo → Revisión y retroalimentación."
        ],
        tags: ["Ciclo Presupuestario", "Etapas", "Control"]
      },
      {
        number: 33,
        title: "Participantes y Herramientas del Ciclo Presupuestario",
        summary:
          "Identifica 5 actores clave (Gerente de TI, CFO/Finanzas, Alta dirección, Áreas usuarias y Comité de Gobierno de TI) y 4 herramientas de apoyo (ERP Financiero como SAP/Oracle, plantillas de Excel, software de gestión de proyectos como MS Project/Jira/Asana y cuadros de mando financieros con KPIs TI).",
        meaning:
          "El presupuesto de TI nunca debe hacerse aislado en el departamento de sistemas: requiere insumos de usuarios, validación del CFO y priorización del Comité de Gobierno.",
        important: [
          "5 actores: Gerente de TI, CFO/Finanzas, Alta dirección, Áreas usuarias y Comité de Gobierno de TI.",
          "Herramientas: ERP financiero, Excel, software de proyectos (Jira/MS Project) y dashboards financieros."
        ],
        tags: ["Actores", "Herramientas", "Ciclo Presupuestario"]
      },
      {
        number: 34,
        title: "Ejemplo de Presupuesto TI Universitario ($243,000)",
        summary:
          "Presenta un presupuesto anual ilustrativo para el área de sistemas de una universidad sumando US$243,000 en 12 líneas: Laboratorios ($40k), Redes ($15k), Licencias ($20k), Plataformas LMS ($25k), Personal soporte ($20k), Personal desarrollo ($30k), Mantenimiento ($15k), Seguridad ($18k), Cloud ($22k), Capacitación ($8k), Innovación académica ($30k) y Contingencia/DRP ($10k).",
        meaning:
          "Ejemplo concreto de cómo se distribuye un presupuesto universitario real combinando operación, personal, seguridad, innovación y contingencia.",
        important: [
          "Total anual estimado: $243,000 distribuidos en 12 rubros.",
          "Incluye explícitamente partidas de capacitación ($8k), innovación ($30k) y contingencia/DRP ($10k)."
        ],
        tags: ["Ejemplo Presupuesto", "Universidad"]
      },
      {
        number: 35,
        title: "TCO (Costo Total de Propiedad) en TI y sus 6 Componentes",
        summary:
          "Define el TCO como el costo real y completo de adquirir, operar y mantener una solución durante toda su vida útil. Agrupa 6 componentes: (1) Adquisición/CAPEX, (2) Operativos/OPEX, (3) Personal, (4) Actualización y mejora, (5) Costos ocultos o indirectos (inactividad, fallas, pérdida de productividad) y (6) Fin de vida útil (migración, borrado seguro, retiro).",
        meaning:
          "Evita caer en la trampa del 'precio de compra barato' revelando todos los gastos posteriores hasta el retiro del activo.",
        important: [
          "TCO abarca desde adquisición hasta fin de vida útil (retiro y eliminación segura de datos).",
          "Incluye costos ocultos/indirectos: downtime, fallas, pérdida de productividad y riesgos de seguridad."
        ],
        tags: ["TCO", "Ciclo de Vida", "Costos Ocultos"]
      },
      {
        number: 36,
        title: "Ejemplo TCO de un Servidor Universitario ($23,500) y Usos",
        summary:
          "Calcula el TCO a 3 años de un servidor: Hardware ($10,000) + Licencia SO ($1,200) + Instalación ($1,000) + Energía 3 años ($1,800) + Mantenimiento 3 años ($3,000) + Personal TI 3 años ($6,000) + Retiro ($500) = $23,500. Contrasta Costo Inicial (corto plazo) vs. TCO (largo plazo) y lista sus 4 usos clave.",
        meaning:
          "Muestra de forma muy intuitiva que un servidor que 'cuesta $10,000' en realidad cuesta $23,500 (más del doble) a lo largo de 3 años.",
        important: [
          "Compra del servidor = $10,000, pero TCO a 3 años = $23,500.",
          "Usos del TCO: comparar alternativas, tomar decisiones de inversión, alinear presupuestos y visibilizar costos ocultos."
        ],
        tags: ["TCO", "Ejemplo Servidor", "Costo Inicial"]
      },
      {
        number: 37,
        title: "ROI (Retorno sobre la Inversión) en TI y Tipos de Valor",
        summary:
          "Define el ROI como la métrica de rentabilidad que indica si un proyecto TI vale la pena económicamente: ROI = (Beneficio Neto / Costo de la inversión) × 100, donde Beneficio Neto = Ingresos o ahorros − Costo (CAPEX + OPEX). Clasifica 4 tipos de valor: ahorros directos, ingresos nuevos, mejoras en productividad y valor intangible.",
        meaning:
          "Traduce el impacto tecnológico a un porcentaje de retorno comprensible para la alta dirección y el área financiera.",
        important: [
          "Beneficio Neto = Ingresos o ahorros generados − Costo de la inversión (CAPEX + OPEX).",
          "4 fuentes de valor: ahorros directos, ingresos nuevos, productividad y valor intangible."
        ],
        tags: ["ROI", "Rentabilidad", "Tipos de Valor"]
      },
      {
        number: 38,
        title: "Ejemplo de ROI: Plataforma de Aprendizaje en Línea",
        summary:
          "Presenta el ejemplo de una plataforma de aprendizaje con costo total $50,000 y beneficios de $15,000 (impresión) + $10,000 (docencia) + $20,000 (matrícula) = $45,000, calculando (45,000 / 50,000) × 100 = 90%. También plantea un segundo ejemplo de ERP ($50,000 inversión, ahorros $20,000/año en 3 años).",
        meaning:
          "Ilustra cómo listar ahorros e ingresos de un proyecto educativo. (Ojo crítico: en esta lámina se toma $45,000 como beneficio neto sin restar el costo de $50,000; la versión 2026-II slide 29 corrige este caso explícitamente).",
        important: [
          "Ejemplo ERP: inversión $50,000, ahorros $20,000/año × 3 = $60,000 → beneficio neto $10,000 → ROI = 20%.",
          "Alerta metodológica: en el cuadro universitario suma beneficios brutos ($45k) como beneficio neto; revisar la corrección en versión 2026-II."
        ],
        tags: ["ROI", "Caso Práctico", "Alerta Metodológica"]
      },
      {
        number: 39,
        title: "¿Para qué Sirve el ROI? y Comparación ROI vs. TCO",
        summary:
          "Resume 4 usos del ROI (evaluar/priorizar proyectos, justificar inversiones ante dirección, medir desempeño post-implementación y apoyar decisiones estratégicas) y lo compara con TCO: TCO mide el costo total (perspectiva de planeamiento/costos) mientras ROI mide el beneficio/rentabilidad (perspectiva de evaluación de valor y retorno).",
        meaning:
          "TCO y ROI son complementarios: el TCO dice cuánto costará realmente y el ROI dice si ese gasto genera suficiente retorno.",
        important: [
          "TCO = mide costo total (planeamiento y análisis de costos).",
          "ROI = mide rentabilidad/beneficio obtenido (evaluación de valor y retorno)."
        ],
        tags: ["ROI vs TCO", "Comparativa"]
      },
      {
        number: 40,
        title: "Evaluación de Inversiones: VAN (Valor Actual Neto)",
        summary:
          "Define el VAN como el valor presente de todos los flujos de caja futuros descontados a una tasa r menos la inversión inicial I₀. Si VAN > 0 el proyecto genera valor; si VAN < 0 no se recomienda invertir. Destaca 4 ventajas: considera valor del dinero en el tiempo, mide rentabilidad real, facilita decisiones estratégicas e integra riesgo y tiempo.",
        meaning:
          "Es la métrica más rigurosa de esta versión para proyectos de mediano y largo plazo como ERPs, migraciones a nube o modernización de data centers.",
        important: [
          "VAN > 0 → genera valor (invertir); VAN < 0 → destruye valor (no invertir).",
          "Ventaja central frente al ROI: considera el valor del dinero en el tiempo e integra riesgo vía tasa de descuento."
        ],
        tags: ["VAN", "Evaluación de Inversiones", "Tasa de Descuento"]
      },
      {
        number: 41,
        title: "Ejemplo Simplificado de VAN: Plataforma Académica",
        summary:
          "Aplica el VAN a una plataforma de gestión académica universitaria con inversión inicial de USD 40,000, flujos esperados de USD 18,000, 20,000 y 22,000 durante 3 años y tasa de descuento del 10%, concluyendo que el VAN es positivo (proyecto rentable) y reforzando sus 4 ventajas en TI.",
        meaning:
          "Muestra la aplicación práctica del VAN en un proyecto educativo; el valor numérico exacto (+US$9,421.49) se detalla paso a paso en la versión 2026-II slide 32.",
        important: [
          "Datos del caso: I₀ = $40,000; Flujos = $18,000 / $20,000 / $22,000; r = 10%.",
          "Resultado: VAN positivo ($9,421.49) → proyecto rentable."
        ],
        tags: ["VAN", "Ejemplo Práctico"]
      },
      {
        number: 42,
        title: "PRI (Payback / Período de Recuperación de la Inversión)",
        summary:
          "Define el PRI como el tiempo que toma recuperar la inversión inicial a partir de los flujos de ingresos o ahorros generados (sumando año a año si no son constantes). Se destaca como indicador de liquidez y riesgo (a menor PRI, menor exposición financiera), útil para e-commerce, nube, RPA o BI.",
        meaning:
          "Responde a la pregunta gerencial más directa: '¿en cuántos años recuperamos nuestra plata?'",
        important: [
          "A menor PRI, menor riesgo financiero y mayor liquidez.",
          "Fácil de calcular (no usa tasa de descuento) y complementa al ROI y VAN."
        ],
        tags: ["PRI", "Payback", "Liquidez"]
      },
      {
        number: 43,
        title: "Ejemplo Aplicado de PRI y sus Limitaciones",
        summary:
          "Calcula el PRI de un sistema de automatización de atención al cliente: Inversión inicial = $20,000, ahorros anuales = $8,000/año → PRI = 20,000 / 8,000 = 2.5 años (2 años y 6 meses). Señala 2 limitaciones clave: no considera el valor del dinero en el tiempo e ignora los flujos posteriores al punto de recuperación.",
        meaning:
          "Ejemplo claro de cálculo directo de Payback y advertencia de por qué no debe usarse como único criterio de decisión.",
        important: [
          "Ejemplo: $20,000 / $8,000 = 2.5 años (2 años y 6 meses).",
          "2 limitaciones clave: ignora el valor del dinero en el tiempo e ignora los flujos posteriores al payback."
        ],
        tags: ["PRI", "Ejemplo Práctico", "Limitaciones"]
      },
      {
        number: 44,
        title: "Tabla Comparativa de Indicadores Financieros (PRI, ROI, VAN, TCO)",
        summary:
          "Compara los 4 indicadores principales de esta versión: PRI (tiempo de recuperación, sin valor del dinero, mide riesgo/liquidez), ROI (% rentabilidad, sin tiempo ni valor del dinero), VAN (valor financiero neto en el tiempo, SÍ considera valor del dinero, ideal VAN > 0) y TCO (costo total ciclo de vida, sin medir retorno/beneficios).",
        meaning:
          "Cuadro comparativo fundamental para elegir el indicador adecuado y reconocer sus limitaciones en preguntas teóricas.",
        important: [
          "Solo el VAN considera el valor del dinero en el tiempo entre los 4 indicadores de esta tabla.",
          "TCO mide solo costos; PRI mide tiempo/riesgo; ROI mide % rentabilidad simple; VAN mide creación de valor presente."
        ],
        tags: ["Comparativo", "PRI", "ROI", "VAN", "TCO"]
      },
      {
        number: 45,
        title: "Análisis de Riesgos en Inversiones Tecnológicas (5 Etapas)",
        summary:
          "Define el análisis de riesgos como el proceso de identificar, evaluar y mitigar eventos que afecten retorno, costo o desempeño de un proyecto TI. Detalla 5 etapas: (1) Identificación, (2) Evaluación del impacto, (3) Evaluación de la probabilidad, (4) Priorización y mapa de riesgos y (5) Definición de mitigaciones (prevenir, reducir o transferir).",
        meaning:
          "La rápida obsolescencia tecnológica y los factores humanos hacen que evaluar un proyecto sin análisis de riesgos sea incompleto y peligroso.",
        important: [
          "5 etapas: Identificación → Evaluación de impacto → Evaluación de probabilidad → Priorización (mapa) → Mitigaciones.",
          "Respuestas citadas: prevenir, reducir o transferir riesgos."
        ],
        tags: ["Análisis de Riesgos", "Etapas", "Mitigación"]
      },
      {
        number: 46,
        title: "6 Tipos Comunes de Riesgos en Inversiones TI",
        summary:
          "Clasifica los riesgos en 6 tipos con ejemplos: Tecnológico (incompatibilidad, obsolescencia), Financiero (sobrecostos, subestimar mantenimiento), Operativo (resistencia del personal, curva de aprendizaje), Seguridad (ciberataques, pérdida de datos), Legal/regulatorio (incumplir Ley de Protección de Datos) y Organizacional (falta de apoyo directivo, reestructuración).",
        meaning:
          "Muestra que los proyectos TI fracasan tanto por causas organizacionales, legales o de adopción como por fallas técnicas.",
        important: [
          "6 tipos: Tecnológico, Financiero, Operativo, Seguridad, Legal/regulatorio y Organizacional.",
          "El análisis de riesgos no elimina la incertidumbre, pero permite gestionarla con inteligencia."
        ],
        tags: ["Tipos de Riesgos", "Riesgos TI"]
      },
      {
        number: 47,
        title: "Matriz de Riesgos para Proyectos TI (7 Riesgos Ejemplo)",
        summary:
          "Construye una matriz cualitativa con 7 riesgos concretos, su categoría, probabilidad, impacto, nivel resultante y mitigación. Destaca 2 riesgos de nivel Crítico (Probabilidad Alta + Impacto Alto): Fallo en integración de software (mitigar con pruebas exhaustivas) e Incremento imprevisto en costos de licencias (mitigar revisando cláusulas de escalamiento).",
        meaning:
          "Ejemplo práctico listo para replicar en un business case o evaluación de proyecto TI.",
        important: [
          "2 riesgos Críticos del ejemplo: Fallo de integración de software e Incremento imprevisto en costos de licencias.",
          "Otros riesgos Altos: sobreestimación de proveedor, resistencia al cambio, ciberataque en migración y falta de alineamiento."
        ],
        tags: ["Matriz de Riesgos", "Mitigación", "Ejemplo"]
      },
      {
        number: 48,
        title: "Herramienta 1: Matriz de Priorización (Valor vs. Costo)",
        summary:
          "Presenta la matriz 2×2 de Valor vs. Costo con 4 cuadrantes: Alto Valor + Bajo Costo = 'Quick wins' (aplicar ya); Alto Valor + Alto Costo = Prioridad alta (estratégico); Bajo Valor + Alto Costo = Evitar; Bajo Valor + Bajo Costo = Revisar o descartar.",
        meaning:
          "Herramienta visual rápida para filtrar ideas poco viables y decidir qué iniciativas tecnológicas ejecutar primero.",
        important: [
          "Quick wins = Alto Valor + Bajo Costo (aplicar ya).",
          "Prioridad alta estratégica = Alto Valor + Alto Costo.",
          "Evitar = Bajo Valor + Alto Costo."
        ],
        tags: ["Matriz de Priorización", "Quick Wins", "Valor vs Costo"]
      },
      {
        number: 49,
        title: "Herramienta 2: Business Case (Caso de Negocio)",
        summary:
          "Define el Business Case como el documento formal para justificar una inversión TI y obtener aprobación directiva. Detalla su estructura de 9 secciones (resumen ejecutivo, problema/oportunidad, objetivos, alternativas, costos CAPEX/OPEX, indicadores financieros, riesgos, plan de implementación y recomendación) y un ejemplo retail con RFID (inversión $100k, ahorro $200k/año, riesgo de resistencia al cambio).",
        meaning:
          "Es el entregable ejecutivo que reúne todo el análisis financiero, técnico y de riesgos para conseguir la firma del presupuesto.",
        important: [
          "9 secciones típicas del Business Case desde Resumen ejecutivo hasta Recomendación final.",
          "Ejemplo RFID retail: inversión $100,000 para ahorrar $200,000/año (-30% pérdidas de inventario)."
        ],
        tags: ["Business Case", "Caso de Negocio", "RFID"]
      },
      {
        number: 50,
        title: "Herramienta 3: Dashboard Financiero de Inversiones TI",
        summary:
          "Define el dashboard financiero (Excel, Power BI, Tableau) para monitorear en tiempo real ejecución vs. presupuesto, KPIs (ROI, VAN, TCO), comparativos por categoría y alertas de desvíos. Cierra comparando el rol de las 3 herramientas: Matriz Valor vs. Costo (priorización visual), Business Case (justificación formal) y Dashboard financiero (monitoreo continuo).",
        meaning:
          "Completa la tríada gerencial: priorizar con la matriz, aprobar con el business case y controlar en tiempo real con el dashboard.",
        important: [
          "Tríada de herramientas: Matriz 2×2 (priorización rápida) · Business Case (justificación/aprobación) · Dashboard (monitoreo continuo).",
          "Permite detectar desviaciones o sobrecostos a tiempo."
        ],
        tags: ["Dashboard Financiero", "Monitoreo", "Power BI"]
      },
      {
        number: 51,
        title: "Actividad Práctica (1/2): Sistema Interno vs. SaaS — Cálculo de TCO",
        summary:
          "Plantea digitalizar la matrícula universitaria a 3 años comparando: Opción 1 Sistema Interno ($40,000 inicial + $5,000/año de mantenimiento → TCO 3 años = $55,000) vs. Opción 2 SaaS ($20,000/año → TCO 3 años = $60,000), con beneficios estimados iguales de $30,000/año en ambas. Concluye que a 3 años el sistema interno tiene menor TCO.",
        meaning:
          "Ejercicio práctico clásico sin tasa de descuento para practicar el cálculo directo de TCO comparativo entre construir internamente o contratar SaaS.",
        important: [
          "TCO Sistema Interno (3 años) = $40,000 + ($5,000 × 3) = $55,000.",
          "TCO SaaS (3 años) = $20,000 × 3 = $60,000 → Menor TCO: Sistema Interno."
        ],
        tags: ["Actividad", "TCO", "Sistema Interno vs SaaS"]
      },
      {
        number: 52,
        title: "Actividad Práctica (2/2): Cálculo de ROI y Factores Cualitativos",
        summary:
          "Calcula el ROI a 3 años con beneficios totales de $90,000 ($30,000 × 3): Sistema Interno [(90,000 − 55,000)/55,000 = 63.64%] vs. SaaS [(90,000 − 60,000)/60,000 = 50%], ganando el Sistema Interno en TCO y ROI. Advierte que en decisiones reales también pesan tiempo de implementación, escalabilidad, soporte humano y flexibilidad/dependencia del proveedor.",
        meaning:
          "Cierra recordando que aunque los números simples favorezcan al desarrollo interno, factores como rapidez de salida, escalabilidad y soporte pueden inclinar la balanza real (tema que la versión 2026-II profundiza usando VAN a 5 años).",
        important: [
          "Beneficios 3 años = $90,000; ROI Sistema Interno = (35,000 / 55,000) = 63.64%; ROI SaaS = (30,000 / 60,000) = 50%.",
          "Factores adicionales decisivos: tiempo de implementación, escalabilidad, mantenimiento/soporte y dependencia del proveedor."
        ],
        tags: ["Actividad", "ROI", "Cierre"]
      }
    ]
  }
];
