# Plantilla Maestra: Cómo Crear una Guía Interactiva en 1 Solo Archivo HTML Portable (Para Cualquier Curso)

Este documento explica cómo construir y empaquetar una **plataforma web interactiva completa de estudio en un único archivo `.html` autocontenido** (por ejemplo, `Guia_[Curso]_Examen_Final.html`, de ~500 KB a 2 MB) que se puede **enviar por WhatsApp, Telegram o Drive y abrir con doble clic en cualquier PC o celular sin internet, sin servidor y sin carpetas adicionales**.

---

## 1. ¿Para qué sirve un `.html` Portable?

- **Funciona en cualquier dispositivo:** Doble clic en Windows/Mac o abrir con Chrome/Safari en Android/iPhone.
- **100% Offline:** No requiere Node.js, Python, localhost, internet ni librerías externas.
- **Fácil de compartir:** Un solo archivo ligero que puedes reenviar por WhatsApp a tus compañeros o a tu propio chat para repasar en el bus o antes del examen.
- **Mantiene todo lo interactivo:** Buscador instantáneo, calculadora paso a paso, modo examen, simulacros con verificador, soluciones ocultables, progreso guardado y modo oscuro.

---

## 2. Arquitectura de Módulos (Aplicable a Cualquier Curso)

Al diseñar la app de cualquier curso (Finanzas, Ingeniería, Programación, Redes Neuronales, Estadística, Derecho, Medicina, etc.), organízala en estas vistas en la barra superior:

| Vista / Módulo | Qué debe incluir |
| :--- | :--- |
| **1. Inicio & Fórmulas / Resumen** | Panorama del curso en 1 pantalla, barra de progreso, contadores rápidos y tarjetas con las fórmulas, teoremas, leyes o comandos clave. |
| **2. Teoría & Recordar** | Introducción desde cero (cómo encaja todo), teoría esencial por temas y sección destacada **`📌 RECORDAR`** con las trampas fijas del profesor (siempre visible en el área principal, no apretada en un sidebar). |
| **3. Simulacros de Examen** | 1 o 2 exámenes completos con el puntaje real del profesor, campos para ingresar tus respuestas, botón de **verificar** y solución paso a paso ocultable. |
| **4. Práctica Guiada / Modo Examen** | Ejercicios interactivos por pasos y banco cronometrado para entrenar velocidad y precisión. |
| **5. Herramienta / Calculadora** | Si el curso es numérico: calculadora paso a paso que muestra las tablas y fórmulas sustituidas. Si es técnico/teórico: comparador, simulador o verificador de casos. |
| **6. PPTs Slide × Slide** | Resúmenes ordenados de cada diapositiva/clase del curso con buscador por palabra clave. |
| **7. Preguntas Teóricas** | Banco de preguntas de desarrollo o V/F con botón "Mostrar/Ocultar respuesta" para autoevaluarse. |
| **8. Casos / Ejercicios Resueltos** | Lista en el sidebar **agrupada y coloreada por patrón de examen** (colores pastel suaves y tarjetas de 2 filas que no se corten), mostrando en el panel principal: **Enunciado completo + Datos + Solución paso a paso + Conclusión + Trampa**. |

---

## 3. Reglas Técnicas OBLIGATORIAS para que Funcione en `file://` y WhatsApp

Si rompes alguna de estas 5 reglas, el archivo fallará al abrirse directo en el celular o sin servidor:

1. **Cero `fetch()`, `XMLHttpRequest` o `<script type="module">`:**
   - Al abrir un `.html` directo desde disco (`file://`) o desde WhatsApp (`content://`), el navegador bloquea `fetch` e `import` por seguridad (CORS).
   - **Solución:** Guardar los datos como objetos JS globales clásicos (`window.CASOS = [...]`, `window.PPTS = [...]`) e incrustar todos los `.js` en orden dentro del HTML final.
2. **Cero recursos externos (CDNs, Google Fonts, imágenes externas):**
   - No depender de enlaces a internet (`https://...`) para estilos, fuentes o scripts.
   - Usar fuentes del sistema (`"Segoe UI", system-ui, -apple-system, sans-serif` y `Consolas, monospace`) e íconos Unicode o `<svg>` inline.
3. **Blindar `localStorage` con `try / catch`:**
   - Algunos visores de archivos en Android/iOS o ventanas privadas bloquean `localStorage` y lanzan `SecurityError`. Si no se envuelve en `try { ... } catch {}`, el script se detiene y la app no carga.
   ```javascript
   function safeGet(key, fallback = "") {
     try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; }
   }
   function safeSet(key, val) {
     try { localStorage.setItem(key, val); } catch {}
   }
   ```
4. **Escapar etiquetas de cierre al empaquetar:**
   - Antes de inyectar CSS o JS dentro de `<style>` / `<script>`, reemplazar cualquier `</style` por `<\/style` y cualquier `</script` por `<\/script` para que el navegador no cierre el bloque antes de tiempo.
5. **Diseño 100% Responsive y Peso Ligero (< 2 MB):**
   - El layout debe adaptarse a pantallas de celular (`@media (max-width: 960px)`), con barra superior que no tape el contenido (`ResizeObserver` actualizando `--topbar-h`) y tarjetas que nunca se corten horizontalmente.
   - Evitar incrustar fotos grandes en base64; preferir tablas HTML limpias, diagramas SVG o texto estructurado.

---

## 4. Flujo de Trabajo: Desarrollar Modular → Empaquetar en 1 Solo `.html`

Mantén tu proyecto limpio y fácil de editar en una carpeta `web/`:
```text
web/
├── index.html
├── styles.css
├── data/
│   ├── ppts.js
│   ├── preguntas.js
│   ├── casos.js
│   └── simulacros.js
├── calculator.js
└── app.js
```

Cuando termines de editar, ejecuta este script en **Node.js** para generar el archivo único portable en 1 segundo:

```javascript
// build_portable.js
const fs = require('fs');
const path = require('path');

const webDir = path.join(__dirname, 'web');
const outFile = path.join(__dirname, 'Guia_Curso_Examen_Final.html');

let html = fs.readFileSync(path.join(webDir, 'index.html'), 'utf8');

// 1. Incrustar CSS local
html = html.replace(/<link\s+rel="stylesheet"\s+href="([^"?]+)[^"]*"\s*\/?>/g, (_, relPath) => {
  const css = fs.readFileSync(path.join(webDir, relPath), 'utf8')
    .replace(/<\/style/gi, '<\\/style');
  return `<style>\n/* === ${relPath} === */\n${css}\n</style>`;
});

// 2. Incrustar scripts JS locales en su orden exacto
html = html.replace(/<script\s+src="([^"?]+)[^"]*"><\/script>/g, (_, relPath) => {
  const js = fs.readFileSync(path.join(webDir, relPath), 'utf8')
    .replace(/<\/script/gi, '<\\/script');
  return `<script>\n/* === ${relPath} === */\n${js}\n</script>`;
});

fs.writeFileSync(outFile, html, 'utf8');
const kb = (fs.statSync(outFile).size / 1024).toFixed(1);
console.log(`Generado: ${outFile} (${kb} KB)`);

// Verificación rápida: no deben quedar referencias externas locales
const remCss = (html.match(/<link\s+rel="stylesheet"/g) || []).length;
const remJs  = (html.match(/<script\s+src=/g) || []).length;
console.log(`Links CSS pendientes: ${remCss} | Scripts src pendientes: ${remJs}`);
```

### Verificación obligatoria antes de compartirlo
1. Abrir el `.html` generado directamente con **doble clic** (ruta `file:///...`, **sin** iniciar ningún servidor).
2. Confirmar que cargan todos los contadores (PPTs, preguntas, casos), que el buscador funciona, que la calculadora/simulacros responden y que el botón de tema claro/oscuro funciona sin errores en consola (`F12`).
3. Probar ancho móvil (375 px en DevTools o enviándolo a tu propio chat de WhatsApp) para verificar que nada se corta.

---

## 5. Prompt Listo para Reutilizar en Cualquier Otro Curso

Copia y pega este prompt junto con los PPTs, syllabus, prácticas o exámenes pasados de cualquier curso:

```text
Crea una Plataforma Interactiva de Estudio para el curso [NOMBRE DEL CURSO] y
empaquétala en UN SOLO archivo HTML portable (Guia_[Curso]_Examen_Final.html)
siguiendo estrictamente las reglas de PLANTILLA_APP_PORTABLE_HTML.md.

Requisitos obligatorios:
1. Estructura en carpeta web/ (HTML + CSS + JS vanilla sin frameworks ni CDNs):
   - Vistas: Inicio & Fórmulas, Teoría & Recordar (en área principal), Simulacros
     de Examen (con verificador y soluciones ocultables), Práctica Guiada,
     Calculadora/Herramienta paso a paso, PPTs Slide x Slide, Preguntas Teóricas
     y Casos Resueltos agrupados y coloreados por patrón de examen.
   - Todos los casos deben incluir enunciado/contexto completo, datos, desarrollo
     paso a paso, conclusión y trampas del profesor.
   - Diseño limpio con colores pastel suaves, modo claro/oscuro, buscador global
     y 100% responsive para celular y laptop (sin elementos cortados).
2. Compatibilidad total offline (WhatsApp / celular / doble clic en file://):
   - Cero fetch(), cero ES modules, cero CDNs externos.
   - Todo acceso a localStorage envuelto en try/catch.
   - Empaquetar CSS y todos los JS en un solo archivo Guia_[Curso]_Examen_Final.html
     escapando </script> y </style>, manteniendo el tamaño por debajo de 2 MB.
3. Verificar que el HTML portable abra directo en file:// sin servidor, cargue
   todos los contadores y no tenga errores de consola.
```
