# MÖBIA · Contenido web (one-page) · v3

> Fuente para frontend. Texto listo para volcar. `[CTA]` = botón · `{color}` = línea de marca · `~~texto~~` = tachado visible.
> Regla v3: un titular corto por bloque, como mucho una frase y lo esencial. Sin eyebrows, badges ni subtítulos decorativos. Mucho aire.

---

## CHANGELOG v3 (respecto a v2)

**Motivo:** feedback del cliente: "simplificar, menos rótulos, más corta, más minimalista y aesthetic". Objetivo: menos del 35 % del texto visible de v2, en 7 bloques.

| v2 | v3 | Decisión |
|----|----|----------|
| 0. SEO y menú (6 ítems + enlace "Próximamente" + badge) | **Cabecera** | Menú de 4 ítems + botón. Fuera el enlace secundario y el badge. |
| 1. Hero (eyebrow, subtítulo, 2 tarjetas con etiqueta, dato, CTA y enlace, línea de confianza) | **1. Hero** | H1 "Hecho, no dicho." + una línea + dos accesos de texto. |
| 2. Ticker (10 mensajes) | **Eliminado** | Sin ticker. El tachado ya hace de gesto de marca. |
| 3. Qué es MÖBIA (2 tarjetas + franja) | **Eliminado** | Lo explican el hero y sus dos accesos. |
| 4. Consultoría (2 frentes, listas, banda "¿Te suena?") + 5. Método HECHO (manifiesto de 7, 6 frases, 5 fases largas, 8 reglas, comparativa, 5 entregables, contador, principios) | **2. Consultoría** | Un bloque: 5 letras en una línea cada una + 3 tachados + una regla. Fuera comparativa, contador, entregables, principios, frases y reglas. |
| 6. Planes (3 tarjetas con listas y letra pequeña) | **3. Planes** | 3 líneas: hitos / trimestre 5.400 € / anual 21.600 €. |
| 7. Ecosystem (manifiesto, chips, 3 pasos, lista, transparencia, 3 tarjetas de precio, banda API, proveedores, plazas, reseñas) | **4. Ecosystem** | Titular + una frase + mapa demo + precios en una línea. Proveedores pasa a motivo del formulario. JSON recortado (máx. 3 ítems breves por lista, marcado DEMO intacto). |
| 8. Próximamente (2 tarjetas, imágenes, captura inline) | **6. Próximamente** | Una sola línea con "Avísame". |
| 9. Pulso del sector (6 cifras, 3 editoriales, noria) | **5. Noticias** | Solo la noria. Fuera cifras y editoriales. Ángulo MÖBIA oculto: aparece al pasar el ratón o al enfocar. Sin filtros. |
| 10. FAQ (8–10 preguntas) | **Eliminada** | Precio, método y alcance ya se leen en la página. Las dudas van al formulario. |
| 11. Contacto (10 campos, placeholders dinámicos, columna de datos) | **7. Contacto** | 5 campos + privacidad. Un único mensaje de éxito. |
| 12. Footer (4 columnas + claims + legal) | **Footer** | Una línea. |
| Banner de cookies | **Una línea** | Aceptar / Rechazar. |

**Componentes que se van:** ticker, contador 200→1, reloj 36:00 h, tabla comparativa, tarjetas de entregables, cifras animadas, filtros de noticias, captura inline de lista de espera.
**Componentes que se quedan:** tachado animado (solo en el bloque 2), mapa interactivo, noria de noticias.
**Alias de anclas** (para no romper enlaces): `#operaciones` y `#metodo` → `#consultoria` · `#hecho` → `#consultoria` · `#mobia` → `#inicio` · `#mapa` y `#ecosystem-precios` → `#ecosystem` · `#pulso` → `#noticias` · `#industrial-energy` → `#proximamente` · `#faq` y `#proveedores` → `#contacto`.

---

## Índice v3

| # | Ancla | Bloque | Color |
|---|-------|--------|-------|
| — | `#top` | Cabecera | Neutro |
| 1 | `#inicio` | Hero | Azul `#29B6F6` + violeta `#9B7BFF` |
| 2 | `#consultoria` | Consultoría · HECHO | Azul `#29B6F6` · tachado naranja `#FF7A1A` |
| 3 | `#planes` | Planes | Azul · acento naranja `#FF7A1A` |
| 4 | `#ecosystem` | Ecosystem + mapa | Violeta `#9B7BFF` |
| 5 | `#noticias` | Noticias (noria) | Neutro |
| 6 | `#proximamente` | Próximamente | Neutro · naranja `#FF7A1A` / lima `#A4D42A` |
| 7 | `#contacto` | Contacto + footer | Azul `#29B6F6` |

---

## SEO

**Meta title:** MÖBIA · Consultoría de operaciones y mapa de cadena de valor
**Meta description:** Medimos en planta, implantamos con tu equipo y verificamos el efecto. Y el mapa de tu cadena de valor. Desde Valencia.
**OG title:** MÖBIA · Hecho, no dicho.
**OG description:** Consultoría de operaciones que se mide en planta. Y el mapa de tu cadena de valor.
**OG image:** `photo-planta.jpg`

---

## Cabecera {neutro}

**Logo:** MÖBIA (alt: "MÖBIA, inicio")
**Menú:** Consultoría · Ecosystem · Noticias · Contacto
**Botón:** Hablemos → `#contacto`
**Móvil:** "Menú" / "Cerrar" · **Accesibilidad:** "Saltar al contenido"

---

## 1. Hero `#inicio` {azul + violeta}

**H1:** Hecho, no dicho.

**Línea:** Consultoría de operaciones que se mide en planta. Y el mapa de tu cadena de valor.

**Dos accesos** (texto grande con flecha, sin tarjeta):
- Consultoría → `#consultoria` {azul}
- Ecosystem → `#ecosystem` {violeta}

**Fondo:** `photo-planta.jpg`, muy atenuada.
Alt: "Nave industrial con una línea naranja que marca el flujo de materiales."

---

## 2. Consultoría `#consultoria` {azul · tachado naranja}

**H2:** Más capacidad. Mejor flujo.

**Frase:** Bajamos a planta, encontramos qué te frena y lo cambiamos con tu equipo.

**Método HECHO** (5 letras grandes en fila, azul; una línea debajo de cada una):
- **H** · Hora cero. Medimos el punto de partida.
- **E** · Ensayo. Probamos el cambio en tu proceso.
- **C** · Contraste. Verificamos el efecto.
- **H** · Hábito. Tu equipo lo sostiene.
- **O** · Órbita. Seguimos, si hace falta.

**Tachados** (único gesto disruptivo; se dibujan al entrar en viewport):
- ~~Informe de 200 páginas~~ Un cambio probado en planta.
- ~~Recomendaciones~~ Implantación con tu equipo.
- ~~Depender del consultor~~ Un equipo que sigue sin nosotros.

**Regla (línea pequeña):** Si no hay indicador medible, no empezamos.

Accesibilidad: `<del>`/`<ins>`. Con `prefers-reduced-motion`, mostrar el estado final.

---

## 3. Planes `#planes` {azul · acento naranja}

**H2:** Tres formas de empezar.

Tres filas, una línea cada una (toda la fila es clicable y lleva a `#contacto` con el motivo preseleccionado):

| Plan | Precio | Línea |
|------|--------|-------|
| Por hitos | Presupuesto cerrado | Un problema con fecha, cobrado por hito cerrado. |
| Trimestre de prueba {naranja} | 5.400 € | Tres jornadas en planta. Sin compromiso anual. |
| Anual · Órbita | 21.600 €/año | Una jornada al mes y revisión mensual de indicadores. |

**Nota (pequeña):** Precios sin IVA.

---

## 4. Ecosystem `#ecosystem` {violeta}

**H2:** El mapa de tu cadena de valor.

**Frase:** Encuentra proveedores por lo que saben hacer, eslabón a eslabón.

**Mapa interactivo** (protagonista del bloque)
- **Etiqueta fija:** DEMO
- **Instrucción:** Pulsa un eslabón.
- **Panel:** Entran · Salen · Capacidades · "{empresas} empresas · {verificadas} verificadas"
- **Botón del panel:** Ver empresas (en demo, muestra las fichas de ejemplo)
- **Badges de ficha:** Verificada / Declarada · Promoción
- **Aviso bajo el mapa:** Datos ficticios de demostración.
- **Fallback:** `photo-ecosystem-map.jpg`. Alt: "Red de eslabones conectados de una cadena de valor."

**Precios (una línea):** Web 69 €/mes por bloque de 3 dispositivos · API 399 €/mes · Conector 3.500 € · Sin IVA
**Enlace:** Pide una demo → `#contacto` (motivo "Ecosystem")

**Datos del mapa** (`data/value-chain-demo.json` o embebido; misma estructura que v2, textos recortados):

```json
{
  "demo": true,
  "disclaimer": "Datos ficticios de demostración.",
  "producto": "Cuadro eléctrico industrial",
  "geografia": "España (demo)",
  "actualizado": "2026-11 (demo)",
  "eslabones": [
    {
      "id": "materiales",
      "orden": 1,
      "nombre": "Chapa y materiales",
      "icono": "layers",
      "descripcion": "Chapa y perfiles para la envolvente.",
      "inputs": ["Bobina de acero", "Acero inoxidable", "Perfiles DIN"],
      "outputs": ["Chapa a formato", "Perfiles", "Tornillería"],
      "capacidades": ["Corte de bobina", "Corte a medida", "Entrega JIT"],
      "empresas": 42,
      "verificadas": 18,
      "demo": true
    },
    {
      "id": "corte-plegado",
      "orden": 2,
      "nombre": "Corte y plegado",
      "icono": "scissors",
      "descripcion": "Chapa convertida en piezas de envolvente.",
      "inputs": ["Chapa a formato", "Planos DXF/STEP"],
      "outputs": ["Piezas plegadas", "Placas de montaje", "Envolvente en bruto"],
      "capacidades": ["Corte láser", "Plegado CNC", "Soldadura MIG/TIG"],
      "empresas": 67,
      "verificadas": 29,
      "demo": true
    },
    {
      "id": "tratamiento-superficial",
      "orden": 3,
      "nombre": "Tratamiento superficial",
      "icono": "spray",
      "descripcion": "Protección y acabado de la envolvente.",
      "inputs": ["Envolvente en bruto", "Color RAL", "Clase de corrosión"],
      "outputs": ["Envolvente pintada", "Piezas galvanizadas", "Informe de espesor"],
      "capacidades": ["Pintura en polvo", "Galvanizado", "Cincado"],
      "empresas": 38,
      "verificadas": 15,
      "demo": true
    },
    {
      "id": "aparamenta",
      "orden": 4,
      "nombre": "Aparamenta",
      "icono": "cpu",
      "descripcion": "Componentes eléctricos y de control.",
      "inputs": ["Esquema eléctrico", "BOM"],
      "outputs": ["Protecciones", "Contactores y relés", "PLC y HMI"],
      "capacidades": ["Distribución multimarca", "Kitting", "Programación PLC"],
      "empresas": 54,
      "verificadas": 22,
      "demo": true
    },
    {
      "id": "montaje-cableado",
      "orden": 5,
      "nombre": "Montaje y cableado",
      "icono": "wrench",
      "descripcion": "Envolvente, aparamenta y cableado, integrados.",
      "inputs": ["Envolvente acabada", "Kit de aparamenta", "Esquemas"],
      "outputs": ["Cuadro cableado", "Dossier de montaje"],
      "capacidades": ["Cuadros BT", "Embarrado de cobre", "Serie y bajo pedido"],
      "empresas": 73,
      "verificadas": 31,
      "demo": true
    },
    {
      "id": "ensayo-certificacion",
      "orden": 6,
      "nombre": "Ensayo",
      "icono": "badge-check",
      "descripcion": "Verificación antes del envío.",
      "inputs": ["Cuadro montado", "Protocolo de ensayos"],
      "outputs": ["Informe de ensayos", "Declaración de conformidad", "Acta FAT"],
      "capacidades": ["Ensayos UNE-EN 61439", "Aislamiento", "FAT con cliente"],
      "empresas": 21,
      "verificadas": 9,
      "demo": true
    }
  ],
  "relaciones": [
    { "de": "materiales", "a": "corte-plegado" },
    { "de": "corte-plegado", "a": "tratamiento-superficial" },
    { "de": "tratamiento-superficial", "a": "montaje-cableado" },
    { "de": "aparamenta", "a": "montaje-cableado" },
    { "de": "montaje-cableado", "a": "ensayo-certificacion" }
  ],
  "fichas_ejemplo": [
    {
      "eslabon": "tratamiento-superficial",
      "nombre": "Empresa Demo A",
      "plan": "Gold",
      "posicion": 1,
      "ubicacion": "Valencia (demo)",
      "capacidades": ["Pintura en polvo"],
      "verificacion": "Verificada",
      "valoracion_demo": 4.6,
      "resenas_demo": 7,
      "promocion": true,
      "demo": true
    },
    {
      "eslabon": "tratamiento-superficial",
      "nombre": "Empresa Demo B",
      "plan": "Bronce",
      "posicion": 4,
      "ubicacion": "Castellón (demo)",
      "capacidades": ["Galvanizado"],
      "verificacion": "Verificada",
      "valoracion_demo": 4.2,
      "resenas_demo": 3,
      "promocion": true,
      "demo": true
    },
    {
      "eslabon": "tratamiento-superficial",
      "nombre": "Empresa Demo C",
      "plan": "Platino",
      "posicion": null,
      "ubicacion": "Alicante (demo)",
      "capacidades": ["Cincado"],
      "verificacion": "Declarada",
      "valoracion_demo": null,
      "resenas_demo": 0,
      "promocion": false,
      "demo": true
    }
  ]
}
```

---

## 5. Noticias `#noticias` {neutro}

**H2:** Lo que se mueve.

**Noria** (datos de `data/news.js`, sin cambios de estructura):
- **Tarjeta visible:** punto de color por categoría (sin texto de etiqueta) + titular + "Fuente · fecha".
- **Ángulo MÖBIA:** oculto por defecto. Aparece al pasar el ratón, al enfocar con teclado o al tocar en móvil, precedido de "MÖBIA:". No se muestra el `summary`.
- **Sin filtros** de categoría.
- **Controles:** solo iconos (anterior · pausa · siguiente), con `aria-label` "Anterior" / "Pausar" / "Siguiente". Autoplay lento, pausa al pasar el ratón y con `prefers-reduced-motion`.
- **Vacío:** "Volvemos pronto."

Colores por categoría: energía lima `#A4D42A` · industria naranja `#FF7A1A` · cadena violeta `#9B7BFF` · datos y robótica azul `#29B6F6`.

---

## 6. Próximamente `#proximamente` {neutro · naranja / lima}

Una sola línea, tipografía pequeña, sobre fondo atenuado:

**Próximamente:** <span naranja>MÖBIA Industrial</span> · <span lima>MÖBIA Energy</span> — Avísame →

"Avísame" lleva a `#contacto` con el motivo "Avísame: Industrial / Energy".
(Opcional al pasar el ratón por cada nombre: "Make industry move." / "Move energy forward.")

---

## 7. Contacto `#contacto` {azul}

**H2:** Empecemos por la Hora cero.

**Frase:** Cuéntanos qué te frena. Te respondemos con un siguiente paso concreto.

**Formulario:**

| Campo | Tipo | Obligatorio | Placeholder / opciones |
|-------|------|-------------|------------------------|
| Nombre | texto | Sí | "Tu nombre" |
| Email | email | Sí | "nombre@empresa.com" |
| Empresa | texto | Sí | "Empresa" |
| Motivo | select | Sí | Consultoría · Trimestre de prueba · Acompañamiento anual · Ecosystem / API · Soy proveedor · Avísame: Industrial · Avísame: Energy · Otro |
| Mensaje | textarea | Sí (opcional si el motivo es "Avísame") | "Qué pasa y qué indicador te preocupa." |
| Privacidad | checkbox | Sí | "Acepto la [política de privacidad]." |

**Botón:** Enviar · **Enviando:** Enviando…
**Éxito:** Hecho. Te escribimos pronto.
**Error:** No se ha enviado. Inténtalo de nuevo o escríbenos a hola@mobia.es.
**Errores de campo:** "Obligatorio." · "Email no válido." · "Necesitamos tu consentimiento."

---

## Footer {neutro}

Una línea:
MÖBIA · Operaciones en movimiento · Valencia · hola@mobia.es · Aviso legal · Privacidad · Cookies · © 2026

**Cookies (una línea):** Usamos cookies técnicas y, si aceptas, de análisis. [Aceptar] [Rechazar]

---

## Notas para el equipo (no publicar)

1. **Fidelidad:** sin garantías, clientes, testimonios ni métricas de resultado. Los precios publicados (5.400 €, 21.600 €/año, 69 €/mes por bloque de 3 dispositivos, 399 €/mes, 3.500 €) deben confirmarse con MÖBIA.
2. **Fichas de proveedor** (Platino / Bronce / Gold) no se muestran en v3; entran por el motivo "Soy proveedor". El JSON conserva `plan` y `promocion` para el panel demo.
3. **Email** `hola@mobia.es` es provisional. Confirmar dominio y buzón.
4. **HECHO:** comprobar la disponibilidad del nombre como marca antes de registrarlo.
5. **Imágenes:** solo `photo-planta.jpg` (hero) y `photo-ecosystem-map.jpg` (fallback del mapa). Las demás, reservadas.
6. **Noticias:** el contenido de `data/news.js` lo genera otro proceso; v3 solo cambia la presentación.
