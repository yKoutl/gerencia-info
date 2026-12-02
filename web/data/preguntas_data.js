window.PREGUNTAS_DATA = [
  // =========================================================================
  // PREGUNTAS OFICIALES — GRUPO 9 (02_preguntas/Preguntas_grupo_9.docx)
  // =========================================================================
  {
    id: "pg9-1",
    category: "Preguntas Grupo 9 (Oficiales)",
    number: 1,
    question: "¿Cuándo utilizarías el TCO en lugar del ROI para comparar dos proyectos tecnológicos?",
    answer: "Utilizaría el TCO (Costo Total de Propiedad) en lugar del ROI cuando ambos proyectos cumplen exactamente la misma necesidad operativa o normativa (por ejemplo, proyectos obligatorios de ciberseguridad, respaldo, cumplimiento legal o renovación de infraestructura base) donde los beneficios económicos son equivalentes, idénticos o difíciles de cuantificar en dinero. En ese escenario, la decisión se centra en identificar qué opción cuesta menos a lo largo de todo su ciclo de vida (inversión inicial + costos operativos + costos ocultos + actualizaciones).",
    meaning: "El TCO responde a '¿cuánto me cuesta realmente mantener esta tecnología de principio a fin?', mientras que el ROI responde a '¿cuánto gano sobre lo que invertí?'. Si el servicio que entregan dos opciones es el mismo, gana la que tiene menor costo total de propiedad.",
    important: "Nunca uses solo el precio de compra inicial para comparar; una solución barata hoy puede tener un TCO mucho más alto por mantenimiento, energía, licencias o soporte.",
    tags: ["TCO", "ROI", "Comparación"]
  },
  {
    id: "pg9-2",
    category: "Preguntas Grupo 9 (Oficiales)",
    number: 2,
    question: "Una alternativa tiene menor inversión inicial, pero mayores costos anuales. ¿Qué indicador aplicarías antes de tomar una decisión?",
    answer: "Aplicaría primero el TCO (Costo Total de Propiedad) proyectado a todo el horizonte de evaluación (por ejemplo, 3 o 5 años) para sumar la inversión inicial más todos los costos recurrentes y extraordinarios. Si además existen beneficios económicos distintos o una tasa de descuento relevante, complementaría el análisis con el VAN para evaluar el impacto en el valor del dinero en el tiempo.",
    meaning: "Es el dilema clásico On-Premise (inversión inicial alta, operación moderada) vs. Cloud/SaaS (inversión inicial baja, suscripción anual alta). Solo proyectando el TCO en varios años ves cuál realmente sale más económica.",
    important: "Trampa típica de examen: elegir la opción con menor desembolso en el Año 0 sin sumar los pagos anuales acumulados durante los 5 años.",
    tags: ["TCO", "Cloud", "Costos"]
  },
  {
    id: "pg9-3",
    category: "Preguntas Grupo 9 (Oficiales)",
    number: 3,
    question: "¿Cuándo sería incorrecto elegir automáticamente el proyecto que presenta el menor TCO?",
    answer: "Es incorrecto elegir automáticamente el menor TCO cuando las alternativas generan beneficios económicos distintos (mayores ventas, ahorros operativos, escalabilidad o reducción de caídas), cuando tienen niveles diferentes de calidad, disponibilidad o riesgo, o cuando la opción ligeramente más costosa produce un ROI, TCO neto o VAN claramente superior.",
    meaning: "Lo más barato no siempre es lo más rentable. En los Casos 3 (EduTech) y 5 (RetailAndes), la nube tiene un TCO bruto ligeramente mayor, pero genera tantos beneficios adicionales que su TCO neto y ROI aplastan a la alternativa más barata.",
    important: "El TCO solo mide COSTOS. Si hay beneficios diferenciados, debes evaluar TCO neto, ROI y VAN antes de decidir.",
    tags: ["TCO", "ROI", "VAN", "Decisión"]
  },
  {
    id: "pg9-4",
    category: "Preguntas Grupo 9 (Oficiales)",
    number: 4,
    question: "Dos proyectos tienen el mismo TCO, pero uno genera mayores beneficios económicos. ¿Qué indicador utilizarías para compararlos?",
    answer: "Utilizaría el ROI (Retorno sobre la Inversión) si no se considera tasa de descuento, y el VAN (Valor Actual Neto) si los flujos ocurren en distintos momentos del tiempo y existe un costo de capital (tasa de descuento). También puede compararse el TCO neto (TCO bruto − beneficios acumulados).",
    meaning: "Cuando el costo total es igual, la diferencia está en cuánto valor económico devuelve cada proyecto. Si ambos cuestan S/ 500,000, el que genere mayores beneficios tendrá mejor ROI y, si además los genera antes, mayor VAN.",
    important: "Si los beneficios ocurren en diferentes años, el VAN es superior al ROI porque descuenta los flujos futuros según el valor del dinero en el tiempo.",
    tags: ["ROI", "VAN", "TCO"]
  },
  {
    id: "pg9-5",
    category: "Preguntas Grupo 9 (Oficiales)",
    number: 5,
    question: "Un proyecto obtiene un ROI positivo. ¿Es suficiente este resultado para aprobar la inversión? Sustenta.",
    answer: "No es suficiente. El ROI positivo solo indica que los beneficios acumulados superan al costo total en términos nominales, pero: (1) NO considera el valor del dinero en el tiempo ni el costo de oportunidad del capital (por lo que el VAN podría ser negativo); (2) NO indica en cuánto tiempo se recupera la inversión (el PRI podría exceder el límite de liquidez); y (3) NO refleja riesgos técnicos, operativos, de seguridad o estratégicos.",
    meaning: "Ganar un 15% acumulado en 5 años suena positivo en ROI, pero equivale a menos de 3% anual; si la empresa exige 12% anual (tasa de descuento), en realidad está perdiendo dinero respecto a otras inversiones.",
    important: "Regla de oro del curso: ROI > 0% es condición necesaria, pero NUNCA suficiente por sí sola para aprobar un proyecto TI.",
    tags: ["ROI", "VAN", "PRI", "Decisión"]
  },
  {
    id: "pg9-6",
    category: "Preguntas Grupo 9 (Oficiales)",
    number: 6,
    question: "¿Por qué un proyecto puede presentar un ROI positivo y, al mismo tiempo, un VAN negativo?",
    answer: "Porque el ROI suma los beneficios nominales sin descontarlos (trata igual un dólar recibido hoy que uno recibido en el año 5), mientras que el VAN descuenta cada flujo futuro usando una tasa de descuento (costo de oportunidad del capital). Si los flujos positivos llegan muy tarde o el rendimiento porcentual del proyecto es menor que la tasa mínima exigida por la empresa (TIR < k), el ROI será positivo pero el valor presente de los flujos no alcanzará a cubrir la inversión inicial, dando un VAN negativo.",
    meaning: "El dinero futuro vale menos que el dinero de hoy por costo de oportunidad, inflación y riesgo. Un proyecto puede 'ganar más de lo que costó' en papel (ROI > 0), pero rendir menos de lo mínimo que exige el negocio (VAN < 0).",
    important: "Pregunta fija de examen (también aparece en el Caso 1). Recuerda: ocurre cuando 0 < TIR < tasa de descuento (k).",
    tags: ["ROI", "VAN", "TIR", "Valor del dinero"]
  },
  {
    id: "pg9-7",
    category: "Preguntas Grupo 9 (Oficiales)",
    number: 7,
    question: "Dos proyectos generan el mismo beneficio total, pero uno recibe la mayor parte de sus flujos durante los primeros años. ¿Qué indicador permite identificar cuál crea mayor valor?",
    answer: "El VAN (Valor Actual Neto) —y complementariamente la TIR y el PRI—. El VAN penaliza menos los flujos tempranos porque se dividen entre (1 + k)^t con un exponente t pequeño, de modo que el proyecto que cobra antes tendrá un VAN mayor y creará más valor económico real.",
    meaning: "Recibir S/ 100,000 en el Año 1 vale mucho más que recibir S/ 100,000 en el Año 5, porque ese dinero se puede reinvertir antes y tiene menor incertidumbre. El ROI daría el mismo resultado para ambos; el VAN sí distingue el momento de los flujos.",
    important: "Siempre que cambie el calendario (timing) de los flujos de caja, el indicador correcto para medir creación de valor es el VAN.",
    tags: ["VAN", "Valor del dinero", "PRI"]
  },
  {
    id: "pg9-8",
    category: "Preguntas Grupo 9 (Oficiales)",
    number: 8,
    question: "¿Cuándo debería utilizarse el VAN como principal criterio para aprobar una inversión tecnológica?",
    answer: "Debe utilizarse como criterio principal en proyectos de mediano o largo plazo (varios años), con inversiones iniciales significativas, flujos netos proyectables y una tasa de descuento (costo de capital o tasa mínima requerida) definida por la empresa. En especial cuando se busca medir si el proyecto realmente crea riqueza (VAN > 0) o cuando se comparan proyectos mutuamente excluyentes.",
    meaning: "El VAN es el indicador financiero más sólido porque integra monto invertido, magnitud de flujos, momento en que ocurren y costo de oportunidad del capital en una sola cifra monetaria.",
    important: "Criterio de decisión del VAN: VAN > 0 crea valor (aceptar); VAN = 0 indiferente; VAN < 0 destruye valor (rechazar).",
    tags: ["VAN", "Decisión"]
  },
  {
    id: "pg9-9",
    category: "Preguntas Grupo 9 (Oficiales)",
    number: 9,
    question: "¿Es correcto aprobar un proyecto con un PRI corto si su VAN es negativo? Sustenta tu decisión.",
    answer: "No es correcto aprobarlo. Un PRI corto solo indica que la inversión inicial se recupera rápido en términos nominales, pero un VAN negativo demuestra que el proyecto destruye valor económico una vez que se descuenta el costo de capital y se consideran todos los flujos del horizonte (por ejemplo, si después de recuperar la inversión existen altos costos de cierre, mantenimiento o los flujos descontados no superan la inversión).",
    meaning: "El PRI mide liquidez y velocidad de recuperación, NO rentabilidad ni creación de valor. Recuperar rápido el dinero nominal no sirve si al final el proyecto rinde menos que el costo de financiarse.",
    important: "Regla clave: el PRI es un filtro de liquidez/riesgo, pero nunca debe contradecir un VAN negativo para aprobar una inversión.",
    tags: ["PRI", "VAN", "Decisión"]
  },
  {
    id: "pg9-10",
    category: "Preguntas Grupo 9 (Oficiales)",
    number: 10,
    question: "Un proyecto tiene mayor VAN, pero supera el PRI máximo permitido por la empresa. ¿Qué decisión tomarías y qué información adicional revisarías?",
    answer: "No lo aprobaría automáticamente tal como está planteado, porque incumple una política financiera obligatoria (restricción de liquidez). Lo rechazaría o solicitaría su reformulación (implementación por fases/MVP, esquema SaaS con menor inversión inicial, o financiamiento escalonado). Información adicional a revisar: capacidad real de caja/liquidez de la empresa, flexibilidad de la política del PRI, riesgo tecnológico u obsolescencia del horizonte, perfil de flujos año por año y análisis de sensibilidad.",
    meaning: "Un proyecto puede ser muy rentable en el largo plazo (VAN alto), pero si la empresa se queda sin caja en el año 2 o la tecnología queda obsoleta antes de recuperar la inversión, el proyecto es riesgoso.",
    important: "En casos con doble política (VAN > 0 y PRI <= límite), deben cumplirse AMBAS condiciones para aprobación directa; si falla el PRI, se propone rediseñar por fases.",
    tags: ["VAN", "PRI", "Política financiera"]
  },
  {
    id: "pg9-11",
    category: "Preguntas Grupo 9 (Oficiales)",
    number: 11,
    question: "Una empresa necesita recuperar su inversión en un máximo de tres años por restricciones de liquidez. ¿Qué indicador debe priorizar?",
    answer: "Debe priorizar el PRI (Período de Recuperación de la Inversión), idealmente complementado con el PRI descontado, para verificar que el capital desembolsado regrese a la caja de la empresa dentro del límite de 3 años. Una vez cumplido ese filtro de liquidez, se valida rentabilidad con VAN y TIR.",
    meaning: "Cuando la prioridad urgente es liquidez (recuperar efectivo rápido), el PRI es el filtro determinante.",
    important: "PRI simple = Año anterior + (Saldo pendiente / Flujo del año de recuperación). Si hay tasa de descuento relevante, revisar también el PRI descontado.",
    tags: ["PRI", "Liquidez"]
  },
  {
    id: "pg9-12",
    category: "Preguntas Grupo 9 (Oficiales)",
    number: 12,
    question: "Los beneficios de un proyecto de IA se basan en ventas recuperadas que todavía no han sido demostradas. ¿Cómo tratarías esos beneficios antes de calcular ROI, VAN y PRI?",
    answer: "Los trataría con criterio conservador: (1) separaría los beneficios comprobables/duros (ahorros operativos medibles) de los beneficios estimados/blandos (ventas recuperadas no demostradas); (2) aplicaría supuestos conservadores o factores de ajuste/probabilidad; (3) ejecutaría un piloto o prueba de concepto (PoC) para validar las tasas de conversión reales; y (4) realizaría análisis de sensibilidad con escenarios pesimista, base y optimista (incluyendo un escenario sin esas ventas inciertas).",
    meaning: "En proyectos de IA es muy fácil inflar el ROI en Excel con beneficios comerciales hipotéticos. Si el proyecto solo es viable asumiendo ventas no comprobadas, el riesgo de fracaso financiero es alto.",
    important: "Nunca mezcles beneficios especulativos como si fueran seguros; siempre exige sensibilidad (-15% o -30% en beneficios) o un piloto previo.",
    tags: ["IA", "Sensibilidad", "ROI", "VAN", "PRI"]
  },
  {
    id: "pg9-13",
    category: "Preguntas Grupo 9 (Oficiales)",
    number: 13,
    question: "Una solución Cloud tiene bajo costo inicial, pero un consumo variable difícil de controlar. ¿Qué costos incluirías obligatoriamente en el TCO?",
    answer: "Incluiría obligatoriamente: (1) migración, configuración inicial e integraciones; (2) suscripciones base y consumo variable proyectado de cómputo, almacenamiento, tráfico/egreso de datos y APIs (incluyendo picos de demanda); (3) seguridad, respaldos (backup), alta disponibilidad y monitoreo; (4) soporte, gestión Cloud y FinOps/gobierno de costos; (5) capacitación del personal; y (6) posibles costos de salida (vendor lock-in / migración futura) o contingencia por sobreconsumo.",
    meaning: "El mayor peligro financiero de la nube es la 'sorpresa en la factura mensual' por escalamiento sin control, transferencia de datos y servicios adicionales no presupuestados.",
    important: "En Cloud el TCO debe incorporar costos ocultos y escenarios de crecimiento de demanda, no solo la tarifa base mensual.",
    tags: ["TCO", "Cloud", "Costos variables"]
  },
  {
    id: "pg9-14",
    category: "Preguntas Grupo 9 (Oficiales)",
    number: 14,
    question: "Si TCO, ROI, VAN y PRI conducen a conclusiones diferentes, ¿cómo establecerías el orden de decisión?",
    answer: "El orden técnico recomendado es: (1) VAN como criterio principal de creación de valor económico (debe ser > 0; entre proyectos mutuamente excluyentes, preferir el mayor VAN); (2) PRI (y PRI descontado) como filtro obligatorio de liquidez y riesgo según la política de la empresa; (3) ROI / TIR como medida de eficiencia relativa y margen de seguridad frente a la tasa de descuento; y (4) TCO para controlar el costo total del ciclo de vida y comparar eficiencia de costos (especialmente cuando los beneficios son similares). Todo ello validado finalmente con riesgos estratégicos, técnicos y de cumplimiento.",
    meaning: "Ningún indicador decide solo, pero el VAN manda en creación de valor, el PRI manda en liquidez, la TIR/ROI mide eficiencia porcentual y el TCO controla el gasto total.",
    important: "Jerarquía clave para examen: 1° VAN (valor) → 2° PRI (liquidez/política) → 3° TIR/ROI (eficiencia) → 4° TCO (estructura de costos) → 5° Riesgos no financieros.",
    tags: ["VAN", "PRI", "ROI", "TCO", "Decisión"]
  },
  {
    id: "pg9-15",
    category: "Preguntas Grupo 9 (Oficiales)",
    number: 15,
    question: "¿Aprobarías un proyecto con VAN positivo, ROI favorable y PRI aceptable si presenta riesgos críticos de privacidad, seguridad o dependencia del proveedor? Sustenta.",
    answer: "No lo aprobaría de inmediato. Un proyecto TI no se evalúa únicamente por sus indicadores financieros: una brecha de privacidad o ciberseguridad puede ocasionar multas regulatorias, pérdida de reputación, interrupción operativa y costos no modelados que destruyen el VAN proyectado; y una dependencia crítica del proveedor (vendor lock-in) expone a la empresa a aumentos unilaterales de tarifas o falta de continuidad. Condicionaría su aprobación a implementar controles de mitigación (contratos con SLA y cláusulas de salida, cifrado, cumplimiento normativo y evaluación de riesgos) e incorporar el costo de esos controles en el flujo financiero.",
    meaning: "Un buen Excel no salva un proyecto vulnerable. En Gerencia Informática, el gobierno de TI, la seguridad de la información y la continuidad del negocio son restricciones no negociables.",
    important: "Siempre concluye combinando viabilidad financiera + viabilidad técnica/operativa + gestión de riesgos (seguridad, privacidad, cumplimiento y vendor lock-in).",
    tags: ["Riesgos", "Seguridad", "Gobierno TI", "Decisión"]
  },

  // =========================================================================
  // BANCO DE REPASO PARA EXAMEN — TEMAS 8, 9 Y 12
  // =========================================================================
  {
    id: "rep-1",
    category: "Banco de Repaso para Examen",
    number: 16,
    question: "¿Cuál es la diferencia fundamental entre un costo fijo y un costo variable en proyectos de TI?",
    answer: "Los costos fijos permanecen constantes independientemente del nivel de uso, usuarios o transacciones dentro de un rango (ej. suscripción base, hosting anual, sueldos del equipo fijo, desarrollo inicial). Los costos variables cambian proporcionalmente según el volumen de actividad (ej. comisión del 2% por venta, USD 0.11 por transacción, consumo elástico de cómputo o tokens de IA).",
    meaning: "Identificar qué es fijo y qué es variable permite saber cómo escalará tu gasto cuando crezca el negocio (como en DigiMarket S.A.C. cuando el volumen sube 14%).",
    important: "A mayor volumen de transacciones, suele convenir una opción con mayor costo fijo inicial pero menor costo variable unitario.",
    tags: ["Costos", "Costos variables"]
  },
  {
    id: "rep-2",
    category: "Banco de Repaso para Examen",
    number: 17,
    question: "¿Qué diferencia existe entre TCO bruto y TCO neto en los casos del curso?",
    answer: "El TCO bruto suma exclusivamente todos los egresos del ciclo de vida (inversión inicial + costos operativos anuales + costos extraordinarios/renovaciones). El TCO neto descuenta los beneficios acumulados: TCO neto = TCO bruto − Beneficios acumulados. Si el TCO neto resulta negativo, significa que los beneficios superaron al costo total, generando un excedente neto.",
    meaning: "En el TCO neto, un número negativo es BUENO (indica ganancia neta), mientras que un número positivo significa que los costos superaron a los beneficios.",
    important: "Criterio obligatorio de los Casos 3, 5 y 7: para el ROI SIEMPRE se usa el TCO bruto como denominador: ROI = [(Beneficios − TCO bruto) / TCO bruto] × 100.",
    tags: ["TCO", "ROI"]
  },
  {
    id: "rep-3",
    category: "Banco de Repaso para Examen",
    number: 18,
    question: "¿Cómo se debe tratar el Valor Residual al final del horizonte de un proyecto TI?",
    answer: "El valor residual (dinero recuperado por vender hardware o transferir licencias al final del último año) se trata como un ingreso de caja positivo en el último año del horizonte (Año N). Aumenta el flujo neto del Año N (mejorando el VAN y la TIR) y se suma a los beneficios económicos totales al calcular el ROI acumulado.",
    meaning: "Es el dinero que recuperas al liquidar o reutilizar los activos cuando termina la vida útil evaluada del proyecto.",
    important: "Aparece en Caso 1 (USD 5,000), Caso 2 (USD 20,000) y Caso Avanzado 2 NovaRetail (S/ 40,000). Nunca lo restes del Año 0; va descontado en el último año!",
    tags: ["VAN", "ROI", "Flujo de caja"]
  },
  {
    id: "rep-4",
    category: "Banco de Repaso para Examen",
    number: 19,
    question: "¿Qué significa la TIR (Tasa Interna de Retorno) y cómo se compara con la tasa de descuento (k)?",
    answer: "La TIR es la tasa de descuento r que hace que el VAN sea exactamente igual a cero (0 = −I₀ + Σ FC_t / (1 + r)^t). Representa la rentabilidad anual promedio efectiva del proyecto. Criterio de decisión: si TIR > k (tasa mínima requerida), el proyecto crea valor (VAN > 0) y se acepta; si TIR = k, es indiferente; si TIR < k, destruye valor (VAN < 0) y se rechaza.",
    meaning: "La TIR te dice '¿cuánto % anual me rinde este proyecto?' y también te muestra el margen de seguridad: si tu costo de capital es 12% y la TIR es 37.44%, la tasa podría subir mucho antes de volver inviable el proyecto.",
    important: "En proyectos convencionales, VAN > 0 siempre equivale a TIR > k.",
    tags: ["TIR", "VAN"]
  },
  {
    id: "rep-5",
    category: "Banco de Repaso para Examen",
    number: 20,
    question: "¿Cuál es la diferencia entre PRI simple y PRI descontado?",
    answer: "El PRI simple acumula los flujos de caja nominales sin aplicar la tasa de descuento hasta recuperar la inversión inicial. El PRI descontado acumula los valores presentes de cada flujo (FC_t / (1 + k)^t), por lo que siempre es mayor (más exigente y realista) que el PRI simple, pues incorpora el valor del dinero en el tiempo.",
    meaning: "El PRI simple te dice en cuántos años recuperas los soles/dólares nominales; el PRI descontado te dice en cuántos años recuperas la inversión en dinero de valor presente.",
    important: "Si un proyecto tiene PRI simple = 2.36 años y PRI descontado = 2.84 años (Caso AndeSoft), ambos cumplen un límite de 3 años, lo que refuerza la solidez financiera.",
    tags: ["PRI", "Valor del dinero"]
  },
  {
    id: "rep-6",
    category: "Banco de Repaso para Examen",
    number: 21,
    question: "¿Para qué sirve el análisis de sensibilidad o escenario de estrés en la evaluación de proyectos TI?",
    answer: "Sirve para probar qué tan resistente es la viabilidad financiera del proyecto ante variaciones adversas de sus supuestos clave (por ejemplo, que los beneficios caigan 10% o 15%, o que la inversión inicial aumente 20% por sobrecostos). Permite identificar si el proyecto sigue teniendo VAN > 0, TIR > k y PRI aceptable bajo condiciones pesimistas.",
    meaning: "En TI los sobrecostos y la adopción más lenta de lo esperado son muy frecuentes. Si el proyecto aguanta un escenario de estrés y sigue siendo viable (como AndeSoft y NovaRetail), da mucha confianza al directorio.",
    important: "En AndeSoft (-15% beneficios) el VAN sigue positivo (S/ 105,187) y PRI 2.90 años; en NovaRetail (+20% inv., -10% ben.) todos los criterios siguen cumpliéndose.",
    tags: ["Sensibilidad", "VAN", "TIR", "PRI"]
  },
  {
    id: "rep-7",
    category: "Banco de Repaso para Examen",
    number: 22,
    question: "¿Cómo afecta un costo extraordinario (como una actualización de ciberseguridad en el Año 2 o Año 3) al TCO, al flujo neto y al PRI?",
    answer: "Un costo extraordinario: (1) se suma íntegramente al TCO total; (2) se resta del flujo neto del año específico en que ocurre (reduciendo el flujo de caja de ese año); (3) puede retrasar el PRI si ocurre antes de recuperar la inversión; y (4) reduce el VAN por el monto descontado de ese egreso en dicho año.",
    meaning: "Los proyectos tecnológicos casi nunca tienen gastos perfectamente planos; siempre existen renovaciones de licencias, reentrenamientos de IA o actualizaciones de seguridad en años intermedios.",
    important: "En el Caso 2, el costo extraordinario de USD 18,000 en el Año 2 reduce el flujo del Año 2 a USD 32,000, pero NO impide recuperar la inversión (PRI = 3.37 años).",
    tags: ["TCO", "Flujo de caja", "PRI"]
  },
  {
    id: "rep-8",
    category: "Banco de Repaso para Examen",
    number: 23,
    question: "¿Por qué en Gerencia Informática es fundamental alinear los proyectos de TI con la estrategia del negocio?",
    answer: "Porque la tecnología por sí sola no crea valor si no resuelve problemas críticos del negocio o habilita ventajas competitivas. La alineación estratégica garantiza que el presupuesto de TI se invierta en iniciativas con impacto medible en ingresos, eficiencia operativa, experiencia del cliente y cumplimiento normativo, evitando proyectos aislados o sobredimensionados.",
    meaning: "El gerente de TI no solo administra servidores y software: traduce inversiones tecnológicas en resultados de negocio comprensibles para la alta dirección.",
    important: "Conecta siempre los indicadores financieros (VAN, ROI, TCO) con objetivos estratégicos (disponibilidad, escalabilidad, tiempo de respuesta, control de inventario).",
    tags: ["Estrategia", "Gobierno TI"]
  }
];
