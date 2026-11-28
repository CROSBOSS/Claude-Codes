# MÖBIA · Contenido web (one-page)

> Documento fuente para el desarrollador frontend. Todo el texto está listo para volcar.
> Convenciones: `[CTA]` = botón, `[IMG]` = imagen sugerida + alt, `{color}` = línea de marca del bloque.
> Precios sin IVA. Los datos marcados **DEMO** son ilustrativos y deben mostrarse con su etiqueta.

## Índice de secciones (orden final)

| # | ID ancla | Sección | Línea / color |
|---|----------|---------|---------------|
| 0 | `#top` | Cabecera + menú | Neutro (logo blanco) |
| 1 | `#inicio` | Hero | Operaciones · azul `#29B6F6` |
| 2 | — | Ticker de titulares | Neutro |
| 3 | `#mobia` | Qué es MÖBIA (propuesta + 3 líneas) | Multicolor (azul / violeta / naranja-lima) |
| 4 | `#operaciones` | Intervenciones operativas + acompañamiento anual | Azul `#29B6F6` + naranja `#FF7A1A` (capacidad) |
| 5 | `#ecosystem` | MÖBIA Ecosystem (mapa interactivo, precios, fichas proveedor) | Violeta `#9B7BFF` |
| 6 | `#industrial-energy` | MÖBIA Industrial & Energy | Naranja `#FF7A1A` / Lima `#A4D42A` |
| 7 | `#metodo` | Cómo trabajamos + valores | Azul `#29B6F6` |
| 8 | `#pulso` | Pulso del sector (noria de noticias/datos) | Neutro con acentos por línea |
| 9 | `#faq` | Preguntas frecuentes | Neutro |
| 10 | `#contacto` | Contacto | Azul `#29B6F6` |
| 11 | — | Footer | Neutro |

---

## 0. SEO, cabecera y menú

**Meta title (≤60):** MÖBIA · Partner de operaciones para industria y energía

**Meta description (≤155):** Medimos qué limita tu operación, implantamos la mejora con tu equipo y verificamos el resultado. Consultoría, mapas de cadena de valor y robótica. Valencia.

**Open Graph title:** MÖBIA · Operaciones en movimiento
**Open Graph description:** Intervenciones operativas, MÖBIA Ecosystem y robótica para industria y energía.
**OG image sugerida:** `photo-industria-energia.jpg`

**Logo:** MÖBIA (texto alternativo: "MÖBIA, inicio")

**Menú principal:**
- Qué es MÖBIA → `#mobia`
- Operaciones → `#operaciones`
- Ecosystem → `#ecosystem`
- Industrial & Energy → `#industrial-energy`
- Método → `#metodo`
- FAQ → `#faq`
- `[CTA]` Hablemos → `#contacto`

**Menú móvil:** mismo orden. Botón: "Menú" / "Cerrar".
**Enlace de salto (accesibilidad):** "Saltar al contenido"

---

## 1. Hero `#inicio` {azul #29B6F6}

**Eyebrow:** Partner de operaciones · Industria y energía

**Titular (H1):** Operaciones en movimiento.
(Maquetar "en movimiento." en azul, como en el cartel.)

**Subtítulo:** Medimos qué limita tu operación, implantamos la mejora con tu equipo y verificamos el resultado. En planta y en campo.

**Tres chips bajo el subtítulo:**
- Intervenciones operativas
- MÖBIA Ecosystem
- Industrial & Energy

**CTAs:**
- `[CTA primario]` Empieza con un diagnóstico de capacidad → `#contacto` (preselecciona motivo "Diagnóstico de capacidad")
- `[CTA secundario]` Explora el mapa de cadena de valor → `#ecosystem`

**Línea de confianza (texto pequeño bajo CTAs):** Desde Valencia. Industria en la Comunitat Valenciana · Energía en toda España.

**[IMG]** `photo-industria-energia.jpg`
Alt: "Planta industrial y parque de baterías con paneles solares, separados por una línea azul."

---

## 2. Ticker de titulares {neutro}

Cinta horizontal en bucle. Mensajes propios de marca (no noticias de terceros), separados por "·".

1. Más capacidad. Mejor flujo.
2. Nuevo: mapa demo de cuadro eléctrico industrial en MÖBIA Ecosystem
3. Prueba un trimestre de acompañamiento operativo por 5.400 €
4. Make industry move · Move energy forward
5. API para CRM y ERP: conecta el mapa con tu proceso de compra
6. Proveedores: ficha Platino con 3 meses gratis
7. Convertimos el caos industrial en flujo

Accesibilidad: `aria-label="Mensajes destacados"`, pausa al pasar el ratón y con `prefers-reduced-motion`.

---

## 3. Qué es MÖBIA `#mobia` {multicolor}

**Eyebrow:** Qué es MÖBIA

**Titular (H2):** Resolvemos problemas de operación. Y los convertimos en producto.

**Subtítulo:** MÖBIA es el partner de operaciones para industria y energía. Trabajamos con tu equipo donde ocurre el trabajo, hacemos accesible el conocimiento de las cadenas de valor y desplegamos robótica que se puede repetir en varias instalaciones.

**Tres tarjetas (líneas de negocio):**

### Tarjeta 1 · Intervenciones operativas {azul #29B6F6}
- **Etiqueta:** Consultoría de operaciones
- **Titular:** Operaciones en movimiento.
- **Texto:** Localizamos el cuello de botella, acordamos el cambio, lo implantamos con tu equipo y medimos el efecto. Industria y energía.
- **Pie:** Proyecto por hitos o acompañamiento anual.
- `[CTA]` Ver intervenciones → `#operaciones`

### Tarjeta 2 · MÖBIA Ecosystem {violeta #9B7BFF}
- **Etiqueta:** Inteligencia de cadenas de valor
- **Titular:** El mapa de tu cadena de valor.
- **Texto:** Explora cada eslabón de un producto, compara empresas por capacidad y conecta con ellas. Desde la web o desde tu CRM y ERP.
- **Pie:** Suscripción desde 69 €/mes.
- `[CTA]` Ver Ecosystem → `#ecosystem`

### Tarjeta 3 · Industrial & Energy {naranja #FF7A1A / lima #A4D42A}
- **Etiqueta:** Robótica y operaciones autónomas
- **Titular:** Make industry move. Move energy forward.
- **Texto:** Diseñamos, integramos y operamos robótica multimarca: intralogística autónoma en planta, inspección y logística en activos energéticos.
- **Pie:** Llave en mano, licencia, soporte o RaaS.
- `[CTA]` Ver Industrial & Energy → `#industrial-energy`

**Franja de conexión (texto bajo tarjetas):** Las tres líneas se alimentan entre sí: una intervención revela qué capacidad falta; Ecosystem ayuda a encontrarla; cuando una necesidad se repite, la convertimos en una solución robótica.

**[IMG] opcional fondo:** `photo-planta.jpg`
Alt: "Nave industrial con una línea naranja que marca el flujo de materiales y una diana sobre la máquina cuello de botella."

---

## 4. Intervenciones operativas `#operaciones` {azul #29B6F6 · acento naranja #FF7A1A en capacidad}

**Eyebrow:** Consultoría de operaciones

**Titular (H2):** Más capacidad. Mejor flujo.

**Subtítulo:** Identificamos qué limita tu operación, ponemos en marcha la mejora y medimos el resultado. Con un punto de partida, un responsable y un indicador verificable.

### 4.1 Dos frentes (2 columnas)

**Industria** {naranja}
- **Titular:** Capacidad, planificación y flujo de materiales.
- **Para quién:** Fabricantes con una entrega, una ampliación o una nueva línea en riesgo.
- **Qué atacamos:**
  - Cuellos de botella y capacidad real de línea
  - Planificación y secuenciación
  - Flujo de materiales e intralogística
  - Rampas de producción y entregas comprometidas
- **[IMG]** `photo-planta.jpg` — Alt: "Operario moviendo un palé por un pasillo de planta con la ruta de flujo marcada en naranja."

**Energía** {azul}
- **Titular:** Puesta en marcha, disponibilidad y mantenimiento.
- **Para quién:** Operadores y propietarios de activos con hitos o disponibilidad en riesgo. Solar, eólica, nuclear, gas, hidráulica, almacenamiento y redes.
- **Qué atacamos:**
  - Puesta en servicio y paradas
  - Disponibilidad de activos
  - Organización del mantenimiento
  - Logística de obra y de campo
- **[IMG]** `photo-bess.jpg` — Alt: "Contenedores de almacenamiento de baterías en un parque energético al atardecer."

### 4.2 Método de intervención (3 pasos, estilo cartel "capacidad")

1. **Diagnóstico** — Medimos el cuello de botella y el potencial de mejora.
2. **Desarrollo** — Diseñamos y probamos la solución en tu proceso.
3. **Implantación** — Ponemos la mejora en marcha y medimos el resultado.

**Nota bajo método:** Trabajamos con quien lleva la operación. Antes de cerrar, mostramos punto de partida, resultado y fuente de la evidencia.

### 4.3 Cómo se contrata (2 tarjetas de precio)

**Tarjeta A · Intervención por proyecto**
- **Precio:** Presupuesto cerrado por hitos
- **Incluye:** Alcance acotado, responsable del cliente, indicador acordado, prueba y medición.
- **Ideal para:** Un problema concreto con fecha.
- `[CTA]` Cuéntanos tu reto operativo → `#contacto` (motivo "Intervención operativa")

**Tarjeta B · Acompañamiento operativo anual** (destacada)
- **Badge:** Recomendado para sostener la mejora
- **Precio:** 21.600 €/año
- **Detalle de precio:** Facturación trimestral en 4 cuotas de 5.400 €. Sin IVA.
- **Incluye:**
  - 36 horas por trimestre
  - 3 jornadas en planta al trimestre (una al mes, 8 h)
  - 12 h trimestrales de preparación, análisis y seguimiento
  - Revisión mensual de indicadores y acciones
- **Para:** Cuellos de botella recurrentes, rampas o entregas en riesgo.
- **Letra pequeña:** La revisión mensual consume horas de la bolsa. La oferta detalla cómo computan los desplazamientos. Las jornadas extra requieren tu aprobación. Intervenciones intensivas, puestas en marcha y automatizaciones se presupuestan por proyecto.
- `[CTA primario]` Prueba un trimestre por 5.400 € → `#contacto` (motivo "Trimestre de prueba")
- **Microcopy bajo CTA:** Sin compromiso de anualidad. Si funciona, seguimos.

**CTA de sección (banda naranja):** Empieza con un diagnóstico de capacidad. → `#contacto`

---

## 5. MÖBIA Ecosystem `#ecosystem` {violeta #9B7BFF}

**Eyebrow:** MÖBIA Ecosystem · Inteligencia de cadenas de valor

**Titular (H2):** El mapa de tu cadena de valor.

**Subtítulo:** Explora cada eslabón, compara empresas por capacidad y conecta con ellas. Elige un producto y una geografía: verás quién transforma qué, con qué capacidades y con qué evidencia.

**Para quién (3 chips con icono):** Compras · Operaciones e industrialización · Desarrollo de negocio

### 5.1 Cómo funciona (3 pasos)

1. **Explora** — Consulta las entradas y salidas de cada eslabón, desde materiales hasta montaje y ensayo.
2. **Compara** — Identifica empresas con capacidades similares. Filtra por proceso, geografía y nivel de verificación.
3. **Conecta** — Accede a sus fichas y datos de contacto. O envíalas a tu CRM o ERP por API.

**Bloque "Qué ves en cada eslabón" (lista con iconos):**
- Número de empresas identificadas
- Listado filtrable
- Fichas con inputs, outputs, plantas y capacidades
- Fuente y fecha de cada dato
- Capacidades declaradas y verificadas, diferenciadas

**Principio de transparencia (frase destacada):** Cada mapa indica su cobertura, la fecha de actualización y el nivel de verificación. Una empresa presente en varios eslabones cuenta una sola vez en el filtro activo.

### 5.2 Mapa interactivo · Ejemplo: cuadro eléctrico industrial

**Etiqueta visible:** DEMO · Datos ilustrativos

**Titular (H3):** Recorre un cuadro eléctrico industrial, eslabón a eslabón.

**Texto:** Un responsable de compras necesita un segundo proveedor de pintura en polvo. Abre "Tratamiento superficial", filtra por acabado y compara las plantas que ofrecen esa capacidad. Así funciona el mapa.

**Instrucción UI:** "Pulsa un eslabón para ver inputs, outputs, capacidades y empresas."

**Aviso bajo el mapa:** Datos de demostración. Las cifras de empresas y las fichas son ficticias y no representan a empresas reales.

**[IMG] fallback / fondo:** `photo-ecosystem-map.jpg`
Alt: "Red 3D de eslabones conectados: materiales, componentes, ensamblaje y distribución, con empresas agrupadas por capacidad."

**Datos para el componente (copiar tal cual a `data/value-chain-demo.json` o embebido):**

```json
{
  "demo": true,
  "disclaimer": "Datos ilustrativos de demostración. Número de empresas y fichas ficticios.",
  "producto": "Cuadro eléctrico industrial",
  "geografia": "España (demo)",
  "actualizado": "2026-11 (demo)",
  "eslabones": [
    {
      "id": "materiales",
      "orden": 1,
      "nombre": "Chapa y materiales",
      "icono": "layers",
      "descripcion": "Suministro de chapa de acero, acero inoxidable y perfiles para envolvente y estructura.",
      "inputs": ["Bobina de acero laminado en frío", "Acero inoxidable AISI 304/316", "Perfiles y carriles DIN", "Juntas y tornillería"],
      "outputs": ["Chapa cortada a formato", "Flejes y perfiles", "Kits de tornillería y juntas"],
      "capacidades": ["Corte longitudinal de bobina", "Aplanado y corte a medida", "Almacén y entrega just-in-time", "Certificado de material 3.1"],
      "empresas": 42,
      "verificadas": 18,
      "demo": true
    },
    {
      "id": "corte-plegado",
      "orden": 2,
      "nombre": "Corte y plegado",
      "icono": "scissors",
      "descripcion": "Transformación de chapa en piezas de envolvente: puertas, laterales, placas de montaje y techos.",
      "inputs": ["Chapa a formato", "Planos DXF/STEP", "Lista de piezas"],
      "outputs": ["Piezas cortadas y plegadas", "Placas de montaje mecanizadas", "Envolvente soldada en bruto"],
      "capacidades": ["Corte láser fibra hasta 3 x 1,5 m", "Punzonado CNC", "Plegado CNC hasta 4 m", "Soldadura MIG/TIG", "Inserción de tuercas y espárragos"],
      "empresas": 67,
      "verificadas": 29,
      "demo": true
    },
    {
      "id": "tratamiento-superficial",
      "orden": 3,
      "nombre": "Tratamiento superficial",
      "icono": "spray",
      "descripcion": "Protección y acabado de la envolvente frente a corrosión y uso.",
      "inputs": ["Envolvente y piezas en bruto", "Especificación de color RAL", "Clase de corrosividad requerida"],
      "outputs": ["Envolvente pintada", "Piezas galvanizadas o cincadas", "Informe de espesor y adherencia"],
      "capacidades": ["Desengrase y fosfatado", "Pintura en polvo epoxi-poliéster", "Galvanizado en caliente", "Cincado electrolítico", "Control de espesor y adherencia"],
      "empresas": 38,
      "verificadas": 15,
      "demo": true
    },
    {
      "id": "aparamenta",
      "orden": 4,
      "nombre": "Aparamenta y componentes",
      "icono": "cpu",
      "descripcion": "Componentes eléctricos y de control que se integran en el cuadro.",
      "inputs": ["Esquema eléctrico", "Lista de materiales (BOM)", "Requisitos de potencia y protección"],
      "outputs": ["Interruptores y protecciones", "Contactores y relés", "PLC, HMI y E/S", "Borneros, canaletas y cable"],
      "capacidades": ["Distribución de aparamenta multimarca", "Kitting por proyecto", "Programación de PLC", "Suministro de cable a medida"],
      "empresas": 54,
      "verificadas": 22,
      "demo": true
    },
    {
      "id": "montaje-cableado",
      "orden": 5,
      "nombre": "Montaje y cableado",
      "icono": "wrench",
      "descripcion": "Integración de envolvente, aparamenta y cableado según esquema.",
      "inputs": ["Envolvente acabada", "Kit de aparamenta", "Esquemas y planos de implantación"],
      "outputs": ["Cuadro montado y cableado", "Dossier de montaje", "Etiquetado y marcado"],
      "capacidades": ["Montaje de cuadros de BT hasta 4.000 A", "Cableado de control y potencia", "Embarrado de cobre", "Mecanizado de placas", "Montaje en serie y bajo pedido"],
      "empresas": 73,
      "verificadas": 31,
      "demo": true
    },
    {
      "id": "ensayo-certificacion",
      "orden": 6,
      "nombre": "Ensayo y certificación",
      "icono": "badge-check",
      "descripcion": "Verificación del cuadro antes de su envío e instalación.",
      "inputs": ["Cuadro montado", "Protocolo de ensayos", "Documentación técnica"],
      "outputs": ["Informe de ensayos de rutina", "Declaración de conformidad", "Acta FAT"],
      "capacidades": ["Ensayos de rutina según UNE-EN 61439", "Prueba de aislamiento y rigidez dieléctrica", "Pruebas funcionales y FAT con cliente", "Termografía"],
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
      "capacidades": ["Pintura en polvo", "Fosfatado"],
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
      "capacidades": ["Galvanizado en caliente"],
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
      "capacidades": ["Cincado electrolítico", "Pintura en polvo"],
      "verificacion": "Declarada",
      "valoracion_demo": null,
      "resenas_demo": 0,
      "promocion": false,
      "demo": true
    }
  ]
}
```

**Microcopy del panel lateral del eslabón:**
- Encabezados: "Entran" (inputs) · "Salen" (outputs) · "Capacidades típicas" · "Empresas identificadas"
- Contador: "{empresas} empresas · {verificadas} verificadas" + badge "DEMO"
- Botón: "Ver empresas del eslabón" (en demo abre las fichas de ejemplo o un aviso: "En la versión completa verás el listado filtrable.")
- Etiqueta en fichas destacadas: "Promoción"
- Badges de verificación: "Verificada" / "Declarada"
- Orden: "Ordenar por: Relevancia técnica · Puntuación de compradores"

### 5.3 Precios Ecosystem (3 tarjetas + 1 línea)

**Titular (H3):** Paga por lo que usas.
**Subtítulo:** Suscripción por dispositivos para tu equipo. API por organización para tus sistemas.

**Tarjeta 1 · Ecosystem web**
- **Precio:** 69 €/mes por bloque
- **Unidad:** Hasta 3 dispositivos registrados por bloque
- **Incluye:** Mapas, búsqueda, zoom, fichas y actualizaciones.
- **Ejemplo:** 1–3 dispositivos: 69 €/mes · 4–6 dispositivos: 138 €/mes
- `[CTA]` Solicita una demo

**Tarjeta 2 · API de producción** (destacada)
- **Precio:** 399 €/mes por organización
- **Incluye:** Consultas de productos, eslabones, empresas y capacidades con identificadores estables, fuente y fecha. Cuota de consultas y derechos de uso definidos por contrato. Entorno de pruebas y documentación.
- **Para:** Tu CRM, ERP o integrador autorizado.
- **Microcopy:** Se suma a la suscripción web.
- `[CTA]` Habla con nosotros sobre la API

**Tarjeta 3 · Conector e implantación**
- **Precio:** 3.500 € por implantación (pago único)
- **Incluye:** Configuración, mapeo, pruebas y puesta en marcha.
- **Microcopy:** Integraciones complejas, según alcance.
- `[CTA]` Pide una propuesta

**Línea inferior · Estudio a medida:** ¿Necesitas una cadena que aún no está mapeada? Presupuestamos cobertura, geografía y validación por cadena. → `#contacto` (motivo "Ecosystem")

**Bloque API (banda con icono `</>`):**
- **Titular:** API para CRM y ERP.
- **Texto:** Crea o enriquece cuentas en tu CRM tras confirmar coincidencias. Envía fichas candidatas a tu ERP para compras y homologación. Con revisión humana, permisos por organización, registro de sincronización y límites de uso.

**Nota de precios:** Precios sin IVA.

### 5.4 Para proveedores · Fichas comerciales y podio

**Eyebrow:** Para proveedores

**Titular (H3):** Que te encuentren en el eslabón donde compites.

**Subtítulo:** Activa una ficha comercial en cada eslabón donde tu capacidad esté comprobada. Ficha editable, enlace a tu web, canal de solicitudes y estadísticas de visitas, clics y contactos.

**Tabla / 3 tarjetas (cuota mensual por empresa y eslabón, sin IVA):**

| Plan | Cuota | Visibilidad |
|------|-------|-------------|
| **Platino** | 4 €/mes | Ficha visible en el eslabón. **3 meses gratis** desde la activación. |
| **Bronce** | 9 €/mes | Puesto del 4 al 10 en el bloque de proveedores destacados. |
| **Gold** | 12 €/mes | Puesto del 1 al 3 en el bloque destacado + anuncios personalizados según producto o búsqueda. |

**Todos los planes incluyen:** ficha editable · enlace a tu web · canal para recibir solicitudes · estadísticas.

**Bloque "Plazas limitadas" (badge):**
- **Titular:** 3 plazas Gold y 7 Bronce por eslabón y mercado.
- **Texto:** Las fichas deben cumplir los filtros técnicos de la búsqueda. Si las plazas están ocupadas, entras en lista de espera y el nivel destacado se cobra al activarse. El bloque destacado y los anuncios se etiquetan siempre como promoción.

**Bloque "Reseñas verificadas":**
- **Titular:** Reseñas de compradores con experiencia real.
- **Texto:** Solo opinan organizaciones con una experiencia verificable con el proveedor. Una valoración activa por organización, proveedor y eslabón, con el mismo peso. Mostramos nota, número de aportaciones y fechas. El proveedor puede responder y existe un canal de reclamaciones.
- **Frase de cierre:** Capacidad, reputación y promoción, en la misma búsqueda. Y siempre distinguibles.

**CTAs:**
- `[CTA primario]` Activa tu ficha Platino gratis 3 meses → `#contacto` (motivo "Ficha de proveedor")
- `[CTA secundario]` Consultar plazas disponibles

---

## 6. Industrial & Energy `#industrial-energy` {naranja #FF7A1A · lima #A4D42A}

**Eyebrow:** Robótica y operaciones autónomas

**Titular (H2):** Convertimos el caos industrial en flujo.

**Subtítulo:** Diseñamos, integramos y operamos soluciones robóticas multimarca. Elegimos el equipo según el proceso, coordinamos varias tecnologías y sostenemos el despliegue.

**Selector / pestañas:** "MÖBIA Industrial" · "MÖBIA Energy"

### 6.1 Pestaña MÖBIA Industrial {naranja}
- **Claim:** Make industry move.
- **Titular:** Hacemos que tu industria no se detenga.
- **Texto:** Intralogística autónoma que convierte operaciones complejas en flujos seguros, visibles y escalables.
- **Ecosistema (fila de iconos con "+" y "→"):** AMR / AGV multimarca + Carretillas y equipos manuales + Sensores y RTLS + WMS / MES / ERP → MÖBIA Flow control tower
- **Lo que hacemos:** 1. Diagnóstico de la operación y estrategia de automatización · 2. Ingeniería e integración llave en mano · 3. Software de gestión de flotas (MÖBIA Flow)
- **Resultados que buscamos:** Más productividad · Menos tiempos muertos · Menos costes · Más seguridad y trazabilidad · Flexibilidad para cambiar
- **[IMG]** `photo-amr.jpg` — Alt: "Dos robots móviles autónomos en el pasillo de un almacén industrial."
- **[IMG] secundaria:** `photo-amr-fleet.jpg` — Alt: "Flota de robots móviles circulando por una planta." · `photo-cobots.jpg` — Alt: "Brazos robóticos colaborativos en una línea de montaje."

### 6.2 Pestaña MÖBIA Energy {lima}
- **Claim:** Move energy forward.
- **Titular:** Hacemos que la energía opere con más autonomía.
- **Texto:** Soluciones robotizadas para construir, inspeccionar y mantener infraestructuras energéticas con más seguridad, más datos y más eficiencia.
- **Lo que hacemos:** 1. Diagnóstico y roadmap: priorizamos por retorno, seguridad y madurez tecnológica · 2. Pilotos medibles de inspección, logística de obra, vigilancia y mantenimiento · 3. Ingeniería e integración con SCADA, CMMS y sistemas de planta · 4. MÖBIA Flow control tower: robots, sensores y activos en una capa digital única
- **Sectores y aplicaciones (4 tarjetas con imagen):**
  - **Solar** — Logística, montaje, inspección, limpieza. `photo-solar.jpg` — Alt: "Robot terrestre entre filas de paneles solares."
  - **Eólica** — Inspección, mantenimiento, soporte a operaciones. `photo-eolica.jpg` — Alt: "Dron inspeccionando la pala de un aerogenerador."
  - **BESS / subestaciones** — Rondas autónomas, termografía, detección de anomalías. `photo-bess.jpg` — Alt: "Parque de almacenamiento de baterías y subestación."
  - **Gas / nuclear / entornos críticos** — Teleoperación, inspección remota, seguridad. `photo-nuclear.jpg` — Alt: "Robot de inspección sobre orugas en una instalación industrial crítica."
- **Resultados que buscamos:** Menos riesgo para las personas · Más disponibilidad de activos · Menos tiempos y costes · Más trazabilidad y evidencias · Flexibilidad para escalar
- **[IMG] principal:** `photo-energy-robot.jpg` — Alt: "Robot de inspección y robot móvil junto a contenedores de baterías, con un dron y aerogeneradores al fondo."

### 6.3 Submarcas (5 tarjetas compactas, comunes a ambas pestañas)

| Submarca | Qué es | Cómo se contrata |
|----------|--------|------------------|
| **MÖBIA Integrate** | Consultoría, ingeniería y despliegue llave en mano. Industria: AMR/AGV, sensores e integración. Energía: robots terrestres, drones, visión y teleoperación. | Proyecto por hitos |
| **MÖBIA Flow** | Gestión de flotas y tareas (FMS) y control tower. Se integra con WMS, MES y ERP en industria; con SCADA y sistemas de mantenimiento en energía. | Licencia anual por instalación |
| **MÖBIA Care** | Soporte y operación acordada para que el sistema siga rindiendo. | Servicio recurrente |
| **RaaS** | Robótica como servicio: una cuota por sistema operativo que incluye equipo, software y soporte. | Cuota por sistema |
| **MÖBIA Motion** | Plataformas robóticas propias. En desarrollo: se lanzarán cuando la repetición de necesidades y el coste total lo justifiquen. Hoy desplegamos equipos multimarca. | Próximamente |

**[IMG] Flow:** `photo-control-tower.jpg` — Alt: "Panel de control con el estado de la flota, tareas y activos en tiempo real."

**Por qué MÖBIA (lista con checks):** Visión industrial y energética · Neutral y multimarca · Tecnología práctica y escalable · Enfoque en seguridad y retorno · Acompañamiento continuo

**CTAs:**
- `[CTA primario]` Cuéntanos tu reto → `#contacto` (motivo "Robótica / Industrial & Energy")
- `[CTA secundario]` Propón un piloto

**Microcopy bajo CTA:** Empezamos con un piloto pagado y medible. Si funciona, lo repetimos en otras instalaciones.

---

## 7. Cómo trabajamos + valores `#metodo` {azul #29B6F6}

**Eyebrow:** Cómo trabajamos

**Titular (H2):** Empezamos donde ocurre el trabajo.

**Subtítulo:** Un método común para cada intervención, despliegue o mapa. Sin informes que se quedan en un cajón.

### 7.1 Método (4 pasos en línea temporal)

1. **Diagnóstico** — Observamos la operación, contrastamos datos y medimos el punto de partida. Definimos problema, responsable e indicador.
2. **Desarrollo** — Diseñamos el cambio con quienes lo van a usar y lo probamos en tu proceso.
3. **Implantación** — Ponemos la mejora en marcha con tu equipo y verificamos su efecto con datos.
4. **Acompañamiento** — Sostenemos la mejora, atendemos nuevos cuellos de botella y dejamos al equipo preparado.

### 7.2 Valores (5 tarjetas)

- **Empezamos donde ocurre el trabajo.** Observamos la operación, contrastamos datos y acordamos qué cambio se va a probar.
- **Nos hacemos cargo de lo que implantamos.** Participamos en la ejecución y dejamos al equipo preparado para sostener la mejora.
- **Medimos con honestidad.** Mostramos el punto de partida, el resultado y la fuente de la evidencia. En Ecosystem, indicamos cobertura, fecha y nivel de verificación.
- **Diseñamos con quienes usarán la solución.** Compras, ingeniería, operación y mantenimiento participan según el caso.
- **Invertimos en tecnología con criterio.** Comparamos casos y probamos qué merece producto y qué se adapta por cliente.

**Frase de cierre (visión):** Desde Valencia, construimos una empresa tecnológica europea capaz de repetir soluciones operativas en decenas de instalaciones.

---

## 8. Pulso del sector `#pulso` {neutro, acentos por línea}

**Eyebrow:** Pulso del sector

**Titular (H2):** Lo que mueve a la industria y la energía.

**Subtítulo:** Datos públicos y temas que seguimos de cerca. Con fuente.

**Formato:** noria / carrusel de tarjetas en bucle (autoplay lento, pausable, controles "Anterior" / "Siguiente" / "Pausar"). Cada tarjeta: etiqueta de línea (color), cifra o titular, texto de 1–2 líneas, fuente.

**Tarjetas iniciales (datos con fuente pública citada en el plan):**

1. {azul · Industria} **75 %** — de los fabricantes españoles encuestados usa varias tecnologías digitales avanzadas. *Fuente: BEI, Encuesta de inversión en España 2025.*
2. {lima · Energía} **1.454** — parques eólicos en operación en España. *Fuente: AEE (vía Europa Press).*
3. {lima · Energía} **5** — emplazamientos nucleares en España. *Fuente: MITECO.*
4. {violeta · Ecosystem} **16.577** — empresas industriales españolas con 20 o más asalariados. *Fuente: INE, DIRCE a 1 de enero de 2025.*
5. {naranja · Industria} **373** — establecimientos manufactureros de 100 o más asalariados en la Comunitat Valenciana. *Fuente: IVACE, Estrategia de Reindustrialización de la Comunitat Valenciana.*
6. {violeta · Ecosystem} **45.390** — empresas industriales españolas con seis o más asalariados. *Fuente: INE, DIRCE a 1 de enero de 2025.*

**Tarjetas temáticas (sin cifra, editoriales de MÖBIA):**

7. {naranja} **Segundo proveedor** — Cuando una entrega está en riesgo, encontrar capacidad alternativa por eslabón es más rápido con un mapa que con un directorio.
8. {lima} **Inspección robotizada** — Robots terrestres y drones para rondas, termografía e inspección en activos solares, eólicos y BESS.
9. {azul} **Rampas y nuevas líneas** — El cuello de botella rara vez está donde se espera. Medirlo primero ahorra inversión.

**Pie de sección:** Datos citados de fuentes públicas. Consulta la fuente original para su contexto y fecha.

---

## 9. FAQ `#faq` {neutro}

**Eyebrow:** Preguntas frecuentes
**Titular (H2):** Lo que nos suelen preguntar.

1. **¿Qué tipo de problemas resolvéis en una intervención?**
   Cuellos de botella, falta de capacidad, planificación, flujo de materiales, rampas de producción, puestas en marcha, disponibilidad y mantenimiento. Siempre con un problema concreto, un responsable y un indicador que podamos medir antes y después.

2. **¿Cuánto dura y cuánto cuesta una intervención?**
   Depende del alcance. Presupuestamos cada intervención por hitos, con anticipo y entregables claros. Si necesitas continuidad, el acompañamiento anual cuesta 21.600 €/año sin IVA, en cuatro cuotas trimestrales de 5.400 €.

3. **¿Puedo probar el acompañamiento antes de comprometerme un año?**
   Sí. Puedes contratar un trimestre por 5.400 € sin IVA. Incluye 36 horas: tres jornadas en planta y 12 horas de preparación, análisis y seguimiento. Después decides si continuar con la anualidad.

4. **¿Trabajáis con nuestro equipo o lo hacéis vosotros?**
   Con vuestro equipo. Implantamos la mejora junto a quienes llevan la operación y dejamos al equipo preparado para sostenerla. Cuando el problema lo requiere, sumamos especialistas.

5. **¿De dónde salen los datos de MÖBIA Ecosystem y cómo sé si son fiables?**
   De fuentes públicas con términos compatibles y de aportaciones autorizadas. Cada dato lleva fuente y fecha, y cada mapa indica su cobertura y distingue capacidades declaradas de verificadas.

6. **¿Puedo conectar Ecosystem con mi CRM o ERP?**
   Sí. La API de producción (399 €/mes por organización) permite consultar productos, eslabones, empresas y capacidades. La implantación del conector cuesta 3.500 € por implantación. La primera integración incluye revisión humana, permisos por organización y registro de sincronización.

7. **Soy proveedor: ¿cómo aparezco en el mapa y qué significa estar destacado?**
   El mapa muestra las empresas identificadas con sus capacidades. Además, puedes activar una ficha comercial por eslabón: Platino (4 €/mes, 3 meses gratis), Bronce (9 €/mes, puestos 4–10) o Gold (12 €/mes, puestos 1–3 y anuncios). Las posiciones destacadas se etiquetan como promoción y hay plazas limitadas por eslabón y mercado.

8. **¿Con qué marcas de robots trabajáis?**
   Somos neutrales y multimarca: elegimos AMR, AGV, robots terrestres o drones según el proceso. MÖBIA Flow coordina flotas de distintos fabricantes. Nuestras plataformas propias (MÖBIA Motion) están en desarrollo.

9. **¿Dónde trabajáis?** *(opcional, si el diseño admite 9)*
   Tenemos base en Valencia. En industria empezamos por fabricantes de la Comunitat Valenciana; en energía trabajamos en toda España.

---

## 10. Contacto `#contacto` {azul #29B6F6}

**Eyebrow:** Contacto

**Titular (H2):** Empecemos por tu reto operativo.

**Subtítulo:** Cuéntanos qué limita tu operación o qué capacidad buscas. Te respondemos en 2 días laborables con una propuesta de siguiente paso.
> Nota: confirmar con MÖBIA el compromiso de "2 días laborables" antes de publicar; si no, usar "Te respondemos lo antes posible."

**Datos de contacto (columna lateral):**
- **Email:** hola@mobia.es *(PLACEHOLDER — pendiente de confirmar dominio y buzón)*
- **Ubicación:** Valencia, España
- **Ámbito:** Industria · Comunitat Valenciana / Energía · toda España

**Formulario:**

| Campo | Tipo | Obligatorio | Placeholder / opciones |
|-------|------|-------------|------------------------|
| Nombre y apellidos | texto | Sí | "Tu nombre" |
| Empresa | texto | Sí | "Nombre de la empresa" |
| Cargo | texto | No | "Ej.: Director de operaciones" |
| Email profesional | email | Sí | "nombre@empresa.com" |
| Teléfono | tel | No | "+34 600 000 000" |
| Motivo | select | Sí | Diagnóstico de capacidad · Intervención operativa · Trimestre de prueba de acompañamiento · MÖBIA Ecosystem (demo o suscripción) · API / conector CRM-ERP · Ficha de proveedor · Robótica / Industrial & Energy · Otro |
| Sector | select | No | Industria · Energía solar · Eólica · BESS / redes · Nuclear / gas · Hidráulica · Otro |
| Cuéntanos tu reto | textarea | Sí | "Qué está pasando, desde cuándo y qué indicador te preocupa." |
| Privacidad | checkbox | Sí | "He leído y acepto la [política de privacidad]." |
| Comunicaciones | checkbox | No | "Quiero recibir novedades de MÖBIA (máx. una vez al mes)." |

**Botón:** Enviar mensaje
**Estado enviando:** Enviando…
**Éxito:** "Gracias. Hemos recibido tu mensaje y te escribiremos pronto a {email}."
**Error genérico:** "No hemos podido enviar el mensaje. Inténtalo de nuevo o escríbenos a hola@mobia.es."
**Errores de campo:**
- Requerido: "Este campo es obligatorio."
- Email: "Introduce un email válido."
- Privacidad: "Necesitamos tu consentimiento para responderte."
- Reto (mín. 20 caracteres): "Cuéntanos un poco más para preparar la respuesta."

**Texto legal bajo el botón:** Usaremos tus datos solo para responder a tu solicitud. Puedes ejercer tus derechos escribiendo a hola@mobia.es.

**[IMG] opcional:** `photo-control-tower.jpg` (atenuada de fondo) — Alt: "Panel de control de operaciones."

---

## 11. Footer {neutro}

**Logo + claim:** MÖBIA · Operaciones en movimiento.

**Columna Líneas:** Intervenciones operativas · MÖBIA Ecosystem · MÖBIA Industrial · MÖBIA Energy
**Columna Producto:** Integrate · Flow · Care · RaaS · Motion (próximamente)
**Columna Empresa:** Cómo trabajamos · Pulso del sector · Preguntas frecuentes · Contacto
**Columna Contacto:** hola@mobia.es *(placeholder)* · Valencia, España

**Línea de claims (pequeña):** Más capacidad. Mejor flujo. · El mapa de tu cadena de valor. · Make industry move. · Move energy forward.

**Legal:** © 2026 MÖBIA. Todos los derechos reservados. · Aviso legal · Política de privacidad · Política de cookies
**Nota de precios:** Todos los precios se muestran sin IVA.

**Banner de cookies:** "Usamos cookies técnicas para que la web funcione y, si aceptas, cookies de análisis para mejorarla." Botones: "Aceptar" · "Rechazar" · "Configurar".

---

## Anexo A · Textos alt (resumen)

| Archivo | Alt |
|---------|-----|
| photo-planta.jpg | Nave industrial con una línea naranja que marca el flujo de materiales y una diana sobre la máquina cuello de botella. |
| photo-industria-energia.jpg | Planta industrial y parque de baterías con paneles solares, separados por una línea azul. |
| photo-energy-robot.jpg | Robot de inspección y robot móvil junto a contenedores de baterías, con un dron y aerogeneradores al fondo. |
| photo-amr.jpg | Dos robots móviles autónomos en el pasillo de un almacén industrial. |
| photo-ecosystem-map.jpg | Red 3D de eslabones conectados: materiales, componentes, ensamblaje y distribución. |
| photo-solar.jpg | Robot terrestre entre filas de paneles solares. |
| photo-eolica.jpg | Dron inspeccionando la pala de un aerogenerador. |
| photo-bess.jpg | Parque de almacenamiento de baterías y subestación. |
| photo-nuclear.jpg | Robot de inspección sobre orugas en una instalación industrial crítica. |
| photo-control-tower.jpg | Panel de control con el estado de la flota, tareas y activos en tiempo real. |
| photo-amr-fleet.jpg | Flota de robots móviles circulando por una planta. |
| photo-cobots.jpg | Brazos robóticos colaborativos en una línea de montaje. |

*(Revisar los alt de solar, eólica, nuclear, amr-fleet y cobots tras ver la imagen final; se han redactado por su nombre de archivo.)*

## Anexo B · Botones (inventario)

Hablemos · Empieza con un diagnóstico de capacidad · Explora el mapa de cadena de valor · Ver intervenciones · Ver Ecosystem · Ver Industrial & Energy · Cuéntanos tu reto operativo · Prueba un trimestre por 5.400 € · Solicita una demo · Habla con nosotros sobre la API · Pide una propuesta · Activa tu ficha Platino gratis 3 meses · Consultar plazas disponibles · Cuéntanos tu reto · Propón un piloto · Ver empresas del eslabón · Enviar mensaje

## Anexo C · Notas para el equipo (no publicar)

1. **Email placeholder:** `hola@mobia.es` es un marcador. Los carteles usan `hello@mobiaindustrial.com` y `hello@mobiaenergy.com`; el brief cita `hello@mobia…`. Confirmar dominio y buzón definitivos antes de publicar.
2. **Precios de Ecosystem y fichas:** el plan los presenta como "hipótesis de venta". Se publican como precios porque así lo indica el rol, pero conviene que MÖBIA los confirme. Platino es el plan de entrada (4 €) y Gold el superior (12 €): la nomenclatura es la del plan, aunque resulte contraintuitiva; valorar renombrar.
3. **No publicados a propósito:** precios modelados de intervención (18/22 k€), Flow (9/12 k€), Care y RaaS (54/66 k€), TAM/SAM, facturación prevista, márgenes, DAFO y dependencia del fundador. Son escenarios internos.
4. **Datos DEMO del mapa:** número de empresas, verificadas, fichas "Empresa Demo A/B/C" y valoraciones son ficticios. Mantener siempre la etiqueta "DEMO" visible. No sustituir por nombres reales sin permiso de uso de datos.
5. **Pulso del sector:** las cifras provienen de las fuentes citadas en el plan; verificar fecha y enlace de cada fuente antes de publicar. Para noticias reales futuras, alimentar la noria desde `data/` con titular, fuente, URL y fecha.
6. **Sin testimonios ni logos de clientes:** el plan no aporta referencias autorizadas. Reservar espacio para "Casos" cuando existan.
7. **Errata en cartel industrial:** dice "CAOS IMDUSTRIAL"; en web se usa la forma correcta "caos industrial".
8. **Compromiso de respuesta** ("2 días laborables") pendiente de confirmar.
9. **MÖBIA Motion** se comunica como "en desarrollo / próximamente", coherente con el plan y los carteles.
