# MÖBIA · Contenido web (one-page) · v2

> Documento fuente para el desarrollador frontend. Todo el texto está listo para volcar.
> Convenciones: `[CTA]` = botón, `[IMG]` = imagen sugerida + alt, `{color}` = línea de marca del bloque, `~~texto~~` = tachado visible (efecto de marca, ver 5.1).
> Precios sin IVA. Los datos marcados **DEMO** son ilustrativos y deben mostrarse con su etiqueta.

---

## CHANGELOG v2 (respecto a v1)

**Enfoque nuevo:** la web vende DOS líneas, Consultoría de operaciones (con el método propio **HECHO**) y **MÖBIA Ecosystem**. MÖBIA Industrial y MÖBIA Energy pasan a "Próximamente".

| Sección | Estado | Qué cambia |
|---------|--------|------------|
| 0. SEO y menú | **CAMBIA** | Meta title/description centrados en consultoría + Ecosystem. Menú principal sin "Industrial & Energy"; pasa a enlace secundario "Próximamente" (texto pequeño, a la derecha del menú o en el footer). Nuevo ítem "Método HECHO". |
| 1. Hero | **CAMBIA** | Dos puertas de entrada (Consultoría azul / Ecosystem violeta). Se eliminan el chip "Industrial & Energy" y la imagen industria-energía como protagonista. Nueva línea provocadora "Hecho, no dicho." |
| 2. Ticker | **CAMBIA** | Fuera los mensajes de robótica. "Make industry move · Move energy forward" se sustituye por "Próximamente: MÖBIA Industrial y MÖBIA Energy". Se añaden frases del método HECHO. |
| 3. Qué es MÖBIA | **CAMBIA** | De 3 tarjetas a 2 (Consultoría + Ecosystem). La franja de conexión explica cómo se alimentan entre sí. |
| 4. Consultoría de operaciones | **CAMBIA** | Mantiene los frentes Industria/Energía. Se elimina el método de 3 pasos (lo sustituye la sección 5). Los precios se mueven a la sección 6. |
| 5. Método HECHO | **NUEVA** | Método propio: manifiesto con tachados, frases provocadoras, 5 fases, reglas "Lo que NO hacemos", comparativa, entregables y contador. Absorbe el antiguo "Cómo trabajamos + valores" (antigua sección 7). |
| 6. Cómo se contrata la consultoría | **NUEVA (reorganizada)** | Tres formatos: Intervención HECHO por hitos, Trimestre de prueba 5.400 €, Acompañamiento anual 21.600 €. Antes era 4.3. |
| 7. MÖBIA Ecosystem | **CAMBIA (copy)** | Mismo peso y estructura (mapa, precios, API, proveedores). Copy reescrito al nuevo tono, con su propio mini-manifiesto tachado. JSON del mapa intacto. |
| 8. En el horizonte · Próximamente | **NUEVA (sustituye a la antigua 6)** | La antigua sección grande "Industrial & Energy" (pestañas, 4 tarjetas de sector, tabla de submarcas, galería) se ELIMINA. Queda un bloque compacto con badge "Próximamente" y lista de espera. |
| 9. Pulso del sector | **CAMBIA (menor)** | Se elimina la tarjeta editorial "Inspección robotizada". Se añade "Hecho, no dicho". Datos públicos sin cambios. |
| 10. FAQ | **CAMBIA** | 8 preguntas. Nuevas: método HECHO, "¿y si no hay indicador?", "¿qué pasa al terminar?". La pregunta de marcas de robots pasa a "¿Hacéis robótica?" (Próximamente). |
| 11. Contacto | **CAMBIA** | Nuevos motivos: "Intervención HECHO", "Lista de espera MÖBIA Industrial", "Lista de espera MÖBIA Energy". Se elimina "Robótica / Industrial & Energy". Microcopy específico para lista de espera. |
| 12. Footer | **CAMBIA** | Columna "Producto" (Integrate, Flow, Care, RaaS, Motion) eliminada. Industrial y Energy aparecen como "Próximamente". |
| Antigua 7 "Cómo trabajamos + valores" | **ELIMINADA** | Su contenido vive dentro de la sección 5 (Método HECHO), con equivalencia diagnóstico → desarrollo → implantación → acompañamiento. |
| Anexos | **CAMBIAN** | Alt actualizados (imágenes de robótica pasan a opcionales), inventario de botones nuevo, notas al equipo ampliadas. |

**Componentes nuevos para el frontend:** (a) texto tachado animado (el tachado se dibuja al entrar en viewport y aparece la alternativa); (b) contador "200 → 1" de páginas; (c) reloj de bolsa trimestral "36:00 h"; (d) tabla comparativa con dos columnas; (e) badge "Próximamente" + formulario corto de lista de espera. Todo con `prefers-reduced-motion` (sin animación: se muestra el estado final).

---

## Índice de secciones (orden final v2)

| # | ID ancla | Sección | Línea / color |
|---|----------|---------|---------------|
| 0 | `#top` | Cabecera + menú | Neutro (logo blanco) |
| 1 | `#inicio` | Hero (dos puertas) | Azul `#29B6F6` + violeta `#9B7BFF` |
| 2 | — | Ticker | Neutro |
| 3 | `#mobia` | Qué es MÖBIA (2 líneas) | Azul + violeta |
| 4 | `#consultoria` | Consultoría de operaciones | Azul `#29B6F6` · acento naranja `#FF7A1A` (capacidad) |
| 5 | `#hecho` | Método HECHO | Azul `#29B6F6` · tachados en naranja `#FF7A1A` |
| 6 | `#planes` | Cómo se contrata la consultoría | Azul + naranja (capacidad) |
| 7 | `#ecosystem` | MÖBIA Ecosystem | Violeta `#9B7BFF` |
| 8 | `#proximamente` | En el horizonte · Próximamente | Neutro atenuado · acentos naranja / lima `#A4D42A` |
| 9 | `#pulso` | Pulso del sector | Neutro con acentos por línea |
| 10 | `#faq` | Preguntas frecuentes | Neutro |
| 11 | `#contacto` | Contacto | Azul `#29B6F6` |
| 12 | — | Footer | Neutro |

> Nota de anclas: `#operaciones` pasa a `#consultoria` y `#metodo` a `#hecho`. Mantener `#operaciones`, `#metodo` e `#industrial-energy` como alias (elemento vacío con ese id o redirección por JS) para no romper enlaces ya compartidos. `#industrial-energy` debe apuntar a `#proximamente`.

---

## 0. SEO, cabecera y menú

**Meta title (≤60):** MÖBIA · Consultoría de operaciones y mapas de cadena de valor

**Meta description (≤155):** Método HECHO: medimos en planta, implantamos con tu equipo y verificamos el efecto. Y MÖBIA Ecosystem, el mapa de tu cadena de valor. Valencia.

**Open Graph title:** MÖBIA · Hecho, no dicho.
**Open Graph description:** Consultoría de operaciones que se mide en planta, no en páginas. Y el mapa de tu cadena de valor, eslabón a eslabón.
**OG image sugerida:** `photo-planta.jpg`

**Logo:** MÖBIA (texto alternativo: "MÖBIA, inicio")

**Menú principal:**
- Consultoría → `#consultoria`
- Método HECHO → `#hecho`
- Precios → `#planes`
- Ecosystem → `#ecosystem`
- FAQ → `#faq`
- `[CTA]` Hablemos → `#contacto`

**Enlace secundario (texto pequeño, sin botón, tras el menú o encima en barra fina):** Próximamente: Industrial & Energy → `#proximamente`
Badge junto al texto: "Pronto"

**Menú móvil:** mismo orden; el enlace secundario va al final, separado por una línea. Botón: "Menú" / "Cerrar".
**Enlace de salto (accesibilidad):** "Saltar al contenido"

---

## 1. Hero `#inicio` {azul #29B6F6 + violeta #9B7BFF}

**Eyebrow:** Partner de operaciones · Industria y energía

**Titular (H1):** Operaciones en movimiento.
(Maquetar "en movimiento." en azul, como en el cartel.)

**Subtítulo:** Bajamos a planta, medimos qué limita tu operación y lo cambiamos con tu equipo. Y te damos el mapa para encontrar la capacidad que te falta.

**Línea provocadora (pequeña, mayúsculas espaciadas, sobre los CTAs):** Hecho, no dicho.

**Dos puertas (2 tarjetas grandes lado a lado, ocupan el ancho del hero):**

**Puerta 1 · Consultoría de operaciones** {azul}
- **Etiqueta:** Método HECHO
- **Titular:** Más capacidad. Mejor flujo.
- **Texto:** Sin informes de 200 páginas. Un problema, un responsable, un indicador y un cambio probado en planta.
- **Dato:** Trimestre de prueba: 5.400 €
- `[CTA primario]` Prueba un trimestre → `#planes` (y desde allí a contacto con motivo "Trimestre de prueba")
- `[enlace]` Ver el método → `#hecho`

**Puerta 2 · MÖBIA Ecosystem** {violeta}
- **Etiqueta:** Inteligencia de cadenas de valor
- **Titular:** El mapa de tu cadena de valor.
- **Texto:** Busca proveedores por lo que saben hacer, no por su nombre. Eslabón a eslabón, con fuente y fecha.
- **Dato:** Desde 69 €/mes
- `[CTA]` Explora el mapa demo → `#mapa`
- `[enlace]` Ver precios → `#ecosystem-precios`

**Línea de confianza (texto pequeño bajo las puertas):** Desde Valencia. Industria en la Comunitat Valenciana · Energía en toda España.

**[IMG] fondo (atenuada):** `photo-planta.jpg`
Alt: "Nave industrial con una línea naranja que marca el flujo de materiales y una diana sobre la máquina cuello de botella."
> `photo-industria-energia.jpg` deja de ser imagen de hero. Puede reutilizarse en `#consultoria`.

---

## 2. Ticker {neutro}

Cinta horizontal en bucle. Mensajes propios de marca, separados por "·".

1. Hecho, no dicho.
2. Más capacidad. Mejor flujo.
3. ~~Informe de 200 páginas~~ Un cambio probado en planta. *(tachado visible)*
4. Prueba un trimestre de acompañamiento por 5.400 €
5. El mapa de tu cadena de valor
6. Nuevo: mapa demo de cuadro eléctrico industrial en MÖBIA Ecosystem
7. Si no hay indicador medible, no empezamos.
8. API para CRM y ERP: conecta el mapa con tu proceso de compra
9. Proveedores: ficha Platino con 3 meses gratis
10. Próximamente: MÖBIA Industrial y MÖBIA Energy *(color atenuado, badge "Pronto")*

Accesibilidad: `aria-label="Mensajes destacados"`, pausa al pasar el ratón y con `prefers-reduced-motion`. El tachado debe leerse en lectores de pantalla como "Antes: informe de 200 páginas. Ahora: un cambio probado en planta" (usar `<del>`/`<ins>` o texto oculto).

---

## 3. Qué es MÖBIA `#mobia` {azul + violeta}

**Eyebrow:** Qué es MÖBIA

**Titular (H2):** Dos herramientas. Un objetivo: que tu operación se mueva.

**Subtítulo:** Arreglamos lo que frena tu planta o tu activo. Y hacemos visible quién puede fabricar cada pieza de tu cadena de valor.

**Dos tarjetas:**

### Tarjeta 1 · Consultoría de operaciones {azul #29B6F6}
- **Etiqueta:** Método HECHO
- **Titular:** Operaciones en movimiento.
- **Texto:** Localizamos el cuello de botella, probamos el cambio con tu equipo y medimos el efecto. Por hitos o con acompañamiento anual.
- **Pie:** Industria y energía.
- `[CTA]` Ver consultoría → `#consultoria`

### Tarjeta 2 · MÖBIA Ecosystem {violeta #9B7BFF}
- **Etiqueta:** Inteligencia de cadenas de valor
- **Titular:** El mapa de tu cadena de valor.
- **Texto:** Explora cada eslabón de un producto, compara empresas por capacidad y conecta con ellas. Desde la web o desde tu CRM y ERP.
- **Pie:** Suscripción desde 69 €/mes.
- `[CTA]` Ver Ecosystem → `#ecosystem`

**Franja de conexión (bajo las tarjetas, con flecha azul → violeta):** Una intervención revela qué capacidad falta. Ecosystem te dice quién la tiene. Y cada búsqueda real nos enseña qué cadena mapear después.

---

## 4. Consultoría de operaciones `#consultoria` {azul #29B6F6 · acento naranja #FF7A1A}

**Eyebrow:** Consultoría de operaciones

**Titular (H2):** Más capacidad. Mejor flujo.

**Subtítulo:** El cuello de botella no está en la sala de reuniones. Está en planta, en el parque, en la obra. Ahí empezamos.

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

### 4.2 Banda "¿Te suena?" (3 frases cortas, estilo cartel)

- La entrega es en seis semanas y la línea no da.
- Tienes un informe de mejora. Nadie lo ha implantado.
- La puesta en marcha se ha movido tres veces.

**Remate:** Para esto existe HECHO. → `#hecho`

---

## 5. Método HECHO `#hecho` {azul #29B6F6 · tachados naranja #FF7A1A}

**Eyebrow:** Nuestro método

**Titular (H2):** HECHO. No dicho.
(Maquetar "HECHO." en azul enorme; "No dicho." en blanco con menos peso.)

**Subtítulo:** La consultoría tradicional entrega documentos. Nosotros entregamos cambios funcionando en tu operación, medidos y en manos de tu equipo.

**Claim de apoyo:** Consultoría que se mide en planta, no en páginas.

### 5.1 Manifiesto tachado (componente principal)

Lista vertical. Cada línea: texto tachado en gris/naranja → flecha → alternativa en blanco/azul. Animación: el tachado se dibuja de izquierda a derecha al entrar en viewport y después aparece la alternativa.

| Tachado | Lo que hacemos |
|---------|----------------|
| ~~Informe de 200 páginas~~ | Un cambio probado en planta. |
| ~~PowerPoint de 80 diapositivas~~ | Una hoja: problema, responsable, indicador. |
| ~~Recomendaciones~~ | Implantación con tu equipo. |
| ~~Horas facturadas sin rumbo~~ | Hitos con entregable y criterio de cierre. |
| ~~Reuniones en la sala de juntas~~ | Jornadas en planta, donde ocurre el trabajo. |
| ~~"Debería mejorar"~~ | Punto de partida medido y efecto verificado. |
| ~~Depender del consultor~~ | Un equipo preparado para seguir sin nosotros. |

### 5.2 Frases provocadoras (carrusel lento o grid de 6 tarjetas negras con tipografía grande)

- "Recomendar es fácil. Implantar es el trabajo."
- "Ningún PowerPoint ha desatascado una línea."
- "Si no se puede medir, no lo vendemos."
- "El cuello de botella rara vez está donde se espera."
- "Nuestro mejor entregable es que no nos necesites."
- "Hecho, no dicho."

### 5.3 Las cinco fases de HECHO (línea temporal horizontal; cada letra grande en azul)

**Microcopy sobre la línea:** Cinco letras. Cinco fases. Cada una termina con algo que puedes tocar.

**H · Hora cero** — *Diagnóstico*
Bajamos a planta o a campo. Observamos la operación, contrastamos datos y medimos el punto de partida con honestidad, aunque no guste. Acordamos un problema, un responsable de tu equipo y un indicador.
**Entregable:** Hoja Cero.

**E · Ensayo** — *Desarrollo*
Diseñamos el cambio con quienes lo van a usar y lo probamos en tu proceso, a escala real y acotada. Si no funciona, lo sabemos pronto y ajustamos.
**Entregable:** Ficha de cambio.

**C · Contraste** — *Implantación y verificación*
Ponemos la mejora en marcha con tu equipo y comparamos con la Hora cero. Mostramos el punto de partida, el resultado y la fuente de la evidencia.
**Entregable:** Acta de contraste.

**H · Hábito** — *Relevo al equipo*
Convertimos el cambio en la forma normal de trabajar: estándar, responsable y rutina de seguimiento. Tu equipo lo sostiene; nosotros nos apartamos.
**Entregable:** Plan de relevo.

**O · Órbita** — *Acompañamiento*
Si la operación necesita continuidad, seguimos en órbita: una jornada en planta al mes, revisión mensual de indicadores y atención a los nuevos cuellos de botella.
**Entregable:** Tablero mensual de indicadores y acciones.

**Nota de equivalencia (texto pequeño bajo la línea, para el bloque "Cómo trabajamos"):** Diagnóstico → Desarrollo → Implantación → Acompañamiento. El método de siempre, pero con un cambio funcionando en cada paso, no un documento.

**Nota de hitos:** En una intervención por proyecto, H-E-C-H son los hitos. Cada hito se cierra con su entregable y se factura por hitos. Órbita es el acompañamiento anual (ver `#planes`).

### 5.4 Lo que NO hacemos (reglas · lista con icono de prohibición o "✕" en naranja)

**Titular (H3):** Nuestras reglas. Por escrito.

1. **Si no hay indicador medible, no empezamos.**
2. **Si no hay un responsable de tu lado, no empezamos.** El cambio tiene que tener dueño en tu equipo.
3. **No recomendamos nada que no hayamos probado en tu proceso.**
4. **No cerramos un hito sin evidencia.** Punto de partida, resultado y fuente, sobre la mesa.
5. **No maquillamos la Hora cero.** Si el dato de partida es malo, lo decimos.
6. **No escribimos informes que nadie va a leer.** Si cabe en una hoja, ocupa una hoja.
7. **No sumamos jornadas a escondidas.** Cualquier jornada extra requiere tu aprobación.
8. **No nos quedamos para siempre.** Medimos nuestro trabajo por lo bien que tu equipo sigue sin nosotros.

### 5.5 Comparativa (tabla de dos columnas; columna izquierda gris tachable, derecha azul)

**Titular (H3):** Consultoría tradicional vs. HECHO.

| | Consultoría tradicional | Método HECHO |
|---|---|---|
| Dónde empieza | En una sala, con entrevistas | En planta o en campo, observando la operación |
| Qué mide primero | Lo que se puede contar en una presentación | El punto de partida real, con su fuente |
| Qué entrega | Un informe con recomendaciones | Un cambio probado y funcionando |
| Quién implanta | "El cliente, cuando pueda" | Tu equipo y nosotros, juntos |
| Cómo se cobra | Horas o fases genéricas | Hitos con entregable, o bolsa trimestral con consumo visible |
| Cómo se cierra | Con una presentación final | Con un acta de contraste: antes, después y evidencia |
| Qué queda | Un documento en una carpeta | Un equipo que sostiene la mejora |

**Pie de tabla (pequeño):** Comparativa ilustrativa de enfoques, no de empresas concretas.

### 5.6 Entregables (5 tarjetas tipo "documento físico", ligeramente giradas, con nombre propio)

- **Hoja Cero** — Una página: problema, responsable, indicador, punto de partida y fuente del dato. Se firma antes de empezar.
- **Ficha de cambio** — Qué se cambia, quién lo hace, cómo se hace y cómo se sabe que funciona.
- **Acta de contraste** — Antes y después del indicador, con la fuente de la evidencia. Sin adjetivos.
- **Plan de relevo** — Estándar, responsable y rutina para que tu equipo sostenga la mejora.
- **Tablero mensual** — Indicadores, acciones abiertas y horas consumidas de la bolsa. En Órbita, cada mes.

### 5.7 Contador (componente animado, 3 cifras en fila)

1. **Contador de páginas:** número que baja de **200** a **1** al entrar en viewport. Etiqueta: "páginas de informe. La que cuenta es la Hoja Cero."
2. **Reloj de bolsa:** "**36:00 h**" con estética de temporizador. Etiqueta: "por trimestre en Órbita. Ves el consumo en cada revisión mensual."
3. **Trío fijo:** "**1 · 1 · 1**". Etiqueta: "un problema, un responsable, un indicador."

`prefers-reduced-motion`: mostrar directamente "1", "36:00 h" y "1 · 1 · 1".

### 5.8 Principios (fila compacta de 5 iconos, recoge los valores de v1)

- **Empezamos donde ocurre el trabajo.**
- **Nos hacemos cargo de lo que implantamos.**
- **Medimos con honestidad.**
- **Diseñamos con quienes usarán la solución.**
- **Invertimos en tecnología con criterio.**

**CTA de sección (banda naranja):** ¿Tienes un problema con indicador? Empezamos por la Hora cero. → `#contacto` (motivo "Intervención HECHO")

---

## 6. Cómo se contrata la consultoría `#planes` {azul · acento naranja}

**Eyebrow:** Precios de consultoría

**Titular (H2):** Precio claro. Alcance acotado.

**Subtítulo:** Elige cómo empezar. En los tres formatos aplica el método HECHO y sus reglas.

**Tarjeta A · Intervención HECHO**
- **Precio:** Presupuesto cerrado por hitos
- **Formato:** Hora cero → Ensayo → Contraste → Hábito. Anticipo y cobro por hito cerrado.
- **Incluye:** Alcance acotado, responsable de tu equipo, indicador acordado, prueba en proceso, acta de contraste y plan de relevo.
- **Ideal para:** Un problema concreto con fecha: una entrega, una rampa, una puesta en marcha.
- `[CTA]` Cuéntanos tu reto → `#contacto` (motivo "Intervención HECHO")

**Tarjeta B · Trimestre de prueba** (destacada · badge "Empieza aquí")
- **Precio:** 5.400 €
- **Detalle:** Un trimestre de Órbita, sin compromiso de anualidad.
- **Incluye:** 36 horas: tres jornadas en planta (una al mes, 8 h) y 12 h de preparación, análisis y seguimiento. Hoja Cero en la primera jornada.
- **Microcopy:** Si funciona, seguimos. Si no, te quedas con la Hoja Cero y el tablero.
- `[CTA primario]` Prueba un trimestre por 5.400 € → `#contacto` (motivo "Trimestre de prueba")

**Tarjeta C · Acompañamiento anual (Órbita)**
- **Precio:** 21.600 €/año
- **Detalle de precio:** Cuatro cuotas trimestrales de 5.400 €.
- **Incluye:**
  - 36 horas por trimestre
  - 3 jornadas en planta al trimestre (una al mes, 8 h)
  - 12 h trimestrales de preparación, análisis y seguimiento
  - Revisión mensual de indicadores y acciones
  - Tablero mensual con el consumo de la bolsa
- **Para:** Cuellos de botella recurrentes, rampas o entregas en riesgo.
- `[CTA]` Hablemos del acompañamiento anual → `#contacto` (motivo "Acompañamiento anual")

**Letra pequeña (bajo las tarjetas):** Precios sin IVA. La revisión mensual consume horas de la bolsa. La oferta detalla cómo computan los desplazamientos. Las jornadas extra requieren tu aprobación. Intervenciones intensivas, puestas en marcha y automatizaciones se presupuestan por proyecto.

---

## 7. MÖBIA Ecosystem `#ecosystem` {violeta #9B7BFF}

**Eyebrow:** MÖBIA Ecosystem · Inteligencia de cadenas de valor

**Titular (H2):** El mapa de tu cadena de valor.

**Subtítulo:** Un directorio te dice quién existe. El mapa te dice quién puede hacerlo. Elige un producto y una geografía y recorre cada eslabón: quién transforma qué, con qué capacidades y con qué evidencia.

**Mini-manifiesto (mismo componente tachado que 5.1, en violeta):**
- ~~Buscar proveedores por nombre~~ → Buscarlos por lo que saben hacer.
- ~~Listas de contactos sin contexto~~ → Empresas situadas en su eslabón.
- ~~Datos sin fecha~~ → Fuente, fecha y nivel de verificación en cada ficha.
- ~~Copiar y pegar en el CRM~~ → API a tu CRM y ERP.

**Para quién (3 chips con icono):** Compras · Operaciones e industrialización · Desarrollo de negocio

### 7.1 Cómo funciona (3 pasos)

1. **Explora** — Abre el producto y recorre sus eslabones: qué entra, qué sale, desde la chapa hasta el ensayo.
2. **Compara** — Filtra empresas por proceso, geografía y nivel de verificación. Declarado y verificado, siempre separados.
3. **Conecta** — Abre la ficha y contacta. O envíala a tu CRM o ERP por API.

**Bloque "Qué ves en cada eslabón" (lista con iconos):**
- Número de empresas identificadas
- Listado filtrable
- Fichas con inputs, outputs, plantas y capacidades
- Fuente y fecha de cada dato
- Capacidades declaradas y verificadas, diferenciadas

**Principio de transparencia (frase destacada):** Sin letra pequeña en los datos. Cada mapa indica su cobertura, su fecha de actualización y su nivel de verificación. Una empresa presente en varios eslabones cuenta una sola vez en el filtro activo.

### 7.2 Mapa interactivo `#mapa` · Ejemplo: cuadro eléctrico industrial

**Etiqueta visible:** DEMO · Datos ilustrativos

**Titular (H3):** Recorre un cuadro eléctrico industrial, eslabón a eslabón.

**Texto:** Necesitas un segundo proveedor de pintura en polvo. Antes: tres días de llamadas. Con el mapa: abres "Tratamiento superficial", filtras por acabado y comparas las plantas que ofrecen esa capacidad.
> Nota: "tres días de llamadas" es una situación ilustrativa, no una métrica medida. Si se prefiere evitar cualquier cifra, usar "Antes: una ronda de llamadas."

**Instrucción UI:** "Pulsa un eslabón para ver inputs, outputs, capacidades y empresas."

**Aviso bajo el mapa:** Datos de demostración. Las cifras de empresas y las fichas son ficticias y no representan a empresas reales.

**[IMG] fallback / fondo:** `photo-ecosystem-map.jpg`
Alt: "Red 3D de eslabones conectados: materiales, componentes, ensamblaje y distribución, con empresas agrupadas por capacidad."

**Datos para el componente (copiar tal cual a `data/value-chain-demo.json` o embebido; sin cambios respecto a v1):**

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

### 7.3 Precios Ecosystem `#ecosystem-precios` (3 tarjetas + 1 línea)

**Titular (H3):** Paga por lo que usas. Ni un dispositivo más.
**Subtítulo:** Suscripción por bloques de dispositivos para tu equipo. API por organización para tus sistemas.

**Tarjeta 1 · Ecosystem web**
- **Precio:** 69 €/mes por bloque
- **Unidad:** Hasta 3 dispositivos registrados por bloque
- **Incluye:** Mapas, búsqueda, zoom, fichas y actualizaciones.
- **Ejemplo:** 1–3 dispositivos: 69 €/mes · 4–6 dispositivos: 138 €/mes
- `[CTA]` Pide una demo con tu búsqueda real → `#contacto` (motivo "MÖBIA Ecosystem")

**Tarjeta 2 · API de producción** (destacada)
- **Precio:** 399 €/mes por organización
- **Incluye:** Consultas de productos, eslabones, empresas y capacidades con identificadores estables, fuente y fecha. Cuota de consultas y derechos de uso definidos por contrato. Entorno de pruebas y documentación.
- **Para:** Tu CRM, ERP o integrador autorizado.
- **Microcopy:** Se suma a la suscripción web.
- `[CTA]` Habla con nosotros sobre la API → `#contacto` (motivo "API / conector CRM-ERP")

**Tarjeta 3 · Conector e implantación**
- **Precio:** 3.500 € por implantación (pago único)
- **Incluye:** Configuración, mapeo, pruebas y puesta en marcha.
- **Microcopy:** Integraciones complejas, según alcance.
- `[CTA]` Pide una propuesta → `#contacto` (motivo "API / conector CRM-ERP")

**Línea inferior · Estudio a medida:** ¿Tu cadena aún no está en el mapa? Presupuestamos cobertura, geografía y validación por cadena. → `#contacto` (motivo "MÖBIA Ecosystem")

**Bloque API `#api` (banda con icono `</>`):**
- **Titular:** Del mapa a tu CRM. Sin copiar y pegar.
- **Texto:** Crea o enriquece cuentas en tu CRM tras confirmar coincidencias. Envía fichas candidatas a tu ERP para compras y homologación. Con revisión humana, permisos por organización, registro de sincronización y límites de uso.

**Nota de precios:** Precios sin IVA.

### 7.4 Para proveedores `#proveedores` · Fichas comerciales y podio

**Eyebrow:** Para proveedores

**Titular (H3):** Que te encuentren por lo que sabes hacer.

**Subtítulo:** Activa una ficha comercial en cada eslabón donde tu capacidad esté comprobada. Ficha editable, enlace a tu web, canal de solicitudes y estadísticas de visitas, clics y contactos.

**Tabla / 3 tarjetas (cuota mensual por empresa y eslabón, sin IVA):**

| Plan | Cuota | Visibilidad |
|------|-------|-------------|
| **Platino** | 4 €/mes | Ficha visible en el eslabón. **3 meses gratis** desde la activación. |
| **Bronce** | 9 €/mes | Puesto del 4 al 10 en el bloque de proveedores destacados. |
| **Gold** | 12 €/mes | Puesto del 1 al 3 en el bloque destacado + anuncios personalizados según producto o búsqueda. |

**Todos los planes incluyen:** ficha editable · enlace a tu web · canal para recibir solicitudes · estadísticas.

**Bloque "Plazas limitadas" (badge):**
- **Titular:** 3 plazas Gold y 7 Bronce por eslabón y mercado. Ni una más.
- **Texto:** Las fichas deben cumplir los filtros técnicos de la búsqueda. Si las plazas están ocupadas, entras en lista de espera y el nivel destacado se cobra al activarse. El bloque destacado y los anuncios se etiquetan siempre como promoción.

**Bloque "Reseñas verificadas":**
- **Titular:** Opina quien ha trabajado contigo. Nadie más.
- **Texto:** Solo valoran organizaciones con una experiencia verificable con el proveedor. Una valoración activa por organización, proveedor y eslabón, con el mismo peso. Mostramos nota, número de aportaciones y fechas. El proveedor puede responder y existe un canal de reclamaciones.
- **Frase de cierre:** Capacidad, reputación y promoción, en la misma búsqueda. Y siempre distinguibles.

**CTAs:**
- `[CTA primario]` Activa tu ficha Platino gratis 3 meses → `#contacto` (motivo "Ficha de proveedor")
- `[CTA secundario]` Consultar plazas disponibles → `#contacto` (motivo "Ficha de proveedor")

---

## 8. En el horizonte · Próximamente `#proximamente` {neutro atenuado · acentos naranja #FF7A1A / lima #A4D42A}

> Bloque compacto: una sola fila (o dos tarjetas pequeñas) sobre fondo oscuro con menos contraste que el resto. Sin galería, sin pestañas, sin tabla de submarcas. Badge "Próximamente" visible en cada tarjeta.

**Eyebrow:** En el horizonte

**Titular (H2, tamaño menor que el resto de H2):** Lo que viene: robótica para industria y energía.

**Subtítulo:** Cuando una necesidad se repite en varias plantas, la convertimos en solución. Estamos preparando dos líneas nuevas.

**Tarjeta 1 · MÖBIA Industrial** {naranja} · badge "Próximamente"
- **Claim:** Make industry move.
- **Texto:** Intralogística autónoma multimarca: robots móviles, sensores y una capa de control conectada a tus sistemas. Para que el flujo de materiales no se detenga.
- `[CTA]` Avísame → `#contacto` (motivo "Lista de espera MÖBIA Industrial")
- **[IMG] opcional (miniatura):** `photo-amr.jpg` — Alt: "Dos robots móviles autónomos en el pasillo de un almacén industrial."

**Tarjeta 2 · MÖBIA Energy** {lima} · badge "Próximamente"
- **Claim:** Move energy forward.
- **Texto:** Robótica para construir, inspeccionar y mantener activos energéticos: solar, eólica, almacenamiento y entornos críticos. Más seguridad y más datos en campo.
- `[CTA]` Avísame → `#contacto` (motivo "Lista de espera MÖBIA Energy")
- **[IMG] opcional (miniatura):** `photo-energy-robot.jpg` — Alt: "Robot de inspección y robot móvil junto a contenedores de baterías, con un dron y aerogeneradores al fondo."

**Línea bajo las tarjetas (texto pequeño):** Habrá proyectos llave en mano, software de gestión de flotas, soporte y robótica como servicio. Te avisamos cuando esté listo.

**Alternativa de captura (si se prefiere no enviar al formulario largo):** campo único inline.
- Label: "Tu email profesional"
- Selector: "Me interesa: Industrial · Energy · Ambas"
- Botón: "Avísame"
- Éxito: "Hecho. Te escribiremos cuando abramos la línea."
- Error: "Introduce un email válido."
- Legal: "Solo usaremos tu email para avisarte del lanzamiento. [Política de privacidad]"

---

## 9. Pulso del sector `#pulso` {neutro, acentos por línea}

**Eyebrow:** Pulso del sector

**Titular (H2):** Lo que mueve a la industria y la energía.

**Subtítulo:** Datos públicos y temas que seguimos de cerca. Con fuente, como todo lo que hacemos.

**Formato:** noria / carrusel de tarjetas en bucle (autoplay lento, pausable, controles "Anterior" / "Siguiente" / "Pausar"). Cada tarjeta: etiqueta de línea (color), cifra o titular, texto de 1–2 líneas, fuente.

**Tarjetas con dato (fuente pública citada en el plan):**

1. {azul · Industria} **75 %** — de los fabricantes españoles encuestados usa varias tecnologías digitales avanzadas. *Fuente: BEI, Encuesta de inversión en España 2025.*
2. {azul · Energía} **1.454** — parques eólicos en operación en España. *Fuente: AEE (vía Europa Press).*
3. {azul · Energía} **5** — emplazamientos nucleares en España. *Fuente: MITECO.*
4. {violeta · Ecosystem} **16.577** — empresas industriales españolas con 20 o más asalariados. *Fuente: INE, DIRCE a 1 de enero de 2025.*
5. {naranja · Industria} **373** — establecimientos manufactureros de 100 o más asalariados en la Comunitat Valenciana. *Fuente: IVACE, Estrategia de Reindustrialización de la Comunitat Valenciana.*
6. {violeta · Ecosystem} **45.390** — empresas industriales españolas con seis o más asalariados. *Fuente: INE, DIRCE a 1 de enero de 2025.*

**Tarjetas editoriales (sin cifra):**

7. {violeta} **Segundo proveedor** — Cuando una entrega está en riesgo, encontrar capacidad alternativa por eslabón es más rápido con un mapa que con un directorio.
8. {azul} **Rampas y nuevas líneas** — El cuello de botella rara vez está donde se espera. Medirlo primero ahorra inversión.
9. {naranja} **Hecho, no dicho** — Una mejora que nadie implanta no es una mejora. Es un documento.

**Pie de sección:** Datos citados de fuentes públicas. Consulta la fuente original para su contexto y fecha.

---

## 10. FAQ `#faq` {neutro}

**Eyebrow:** Preguntas frecuentes
**Titular (H2):** Lo que nos suelen preguntar. Sin rodeos.

1. **¿Qué es el método HECHO?**
   Nuestra forma de trabajar en cinco fases: Hora cero (medimos el punto de partida en planta), Ensayo (probamos el cambio en tu proceso), Contraste (lo implantamos y verificamos el efecto), Hábito (lo dejamos en manos de tu equipo) y Órbita (acompañamiento mensual, si lo necesitas). Cada fase termina con un entregable concreto, no con un informe.

2. **¿Qué tipo de problemas resolvéis?**
   Cuellos de botella, falta de capacidad, planificación, flujo de materiales, rampas de producción, puestas en marcha, disponibilidad y mantenimiento. En industria y en energía. Siempre con un problema concreto, un responsable y un indicador.

3. **¿Y si no tenemos claro el indicador?**
   Lo definimos juntos en la Hora cero. Pero es una regla: si no hay un indicador medible, no empezamos la implantación. Preferimos decírtelo al principio que cobrarte por algo que nadie podrá verificar.

4. **¿Cuánto cuesta?**
   Las intervenciones se presupuestan cerradas por hitos, con anticipo. El acompañamiento anual cuesta 21.600 €/año en cuatro cuotas trimestrales de 5.400 €. Puedes probar un trimestre por 5.400 € sin compromiso de anualidad. Precios sin IVA.

5. **¿Trabajáis con nuestro equipo o lo hacéis vosotros?**
   Con vuestro equipo. Implantamos junto a quienes llevan la operación y dejamos un plan de relevo para que lo sostengan. Cuando el problema lo requiere, sumamos especialistas. Ninguna jornada extra se hace sin tu aprobación.

6. **¿De dónde salen los datos de MÖBIA Ecosystem y cómo sé si son fiables?**
   De fuentes públicas con términos compatibles y de aportaciones autorizadas. Cada dato lleva fuente y fecha, cada mapa indica su cobertura y distinguimos capacidades declaradas de verificadas.

7. **¿Puedo conectar Ecosystem con mi CRM o ERP?**
   Sí. La API de producción cuesta 399 €/mes por organización y se suma a la suscripción web. La implantación del conector cuesta 3.500 € (pago único). La primera integración incluye revisión humana, permisos por organización y registro de sincronización.

8. **¿Hacéis robótica?**
   Está en camino. MÖBIA Industrial (intralogística autónoma) y MÖBIA Energy (robótica para activos energéticos) son nuestras próximas líneas. Si te interesa, apúntate a la lista de espera y te avisamos.

*(Opcional, si el diseño admite 9-10)*
9. **Soy proveedor: ¿cómo aparezco en el mapa?**
   El mapa muestra las empresas identificadas con sus capacidades. Además, puedes activar una ficha comercial por eslabón: Platino (4 €/mes, 3 meses gratis), Bronce (9 €/mes, puestos 4–10) o Gold (12 €/mes, puestos 1–3 y anuncios). Las posiciones destacadas se etiquetan como promoción.

10. **¿Dónde trabajáis?**
   Tenemos base en Valencia. En industria empezamos por fabricantes de la Comunitat Valenciana; en energía trabajamos en toda España.

---

## 11. Contacto `#contacto` {azul #29B6F6}

**Eyebrow:** Contacto

**Titular (H2):** Empecemos por la Hora cero.

**Subtítulo:** Cuéntanos qué limita tu operación o qué capacidad buscas. Te respondemos en 2 días laborables con un siguiente paso concreto. Sin presentaciones comerciales de 40 diapositivas.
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
| Motivo | select | Sí | Intervención HECHO · Trimestre de prueba (5.400 €) · Acompañamiento anual · MÖBIA Ecosystem (demo o suscripción) · API / conector CRM-ERP · Ficha de proveedor · Lista de espera MÖBIA Industrial · Lista de espera MÖBIA Energy · Otro |
| Sector | select | No | Industria · Energía solar · Eólica · BESS / redes · Nuclear / gas · Hidráulica · Otro |
| Cuéntanos tu reto | textarea | Sí* | "Qué está pasando, desde cuándo y qué indicador te preocupa." |
| Privacidad | checkbox | Sí | "He leído y acepto la [política de privacidad]." |
| Comunicaciones | checkbox | No | "Quiero recibir novedades de MÖBIA (máx. una vez al mes)." |

\* Si el motivo es "Lista de espera MÖBIA Industrial/Energy", el textarea pasa a opcional y cambia su placeholder a: "Opcional: qué proceso o activo te gustaría automatizar."

**Placeholder dinámico del textarea por motivo (opcional):**
- Intervención HECHO / Trimestre / Anual: "Qué está pasando, desde cuándo y qué indicador te preocupa."
- Ecosystem / API: "Qué producto o capacidad buscas, en qué geografía y qué sistema usáis (CRM/ERP)."
- Ficha de proveedor: "En qué eslabones compites y qué capacidades tienes comprobadas."

**Botón:** Enviar mensaje
**Estado enviando:** Enviando…
**Éxito:** "Hecho. Hemos recibido tu mensaje y te escribiremos pronto a {email}."
**Éxito (lista de espera):** "Hecho. Estás en la lista. Te avisaremos en cuanto abramos MÖBIA {Industrial|Energy}."
**Error genérico:** "No hemos podido enviar el mensaje. Inténtalo de nuevo o escríbenos a hola@mobia.es."
**Errores de campo:**
- Requerido: "Este campo es obligatorio."
- Email: "Introduce un email válido."
- Privacidad: "Necesitamos tu consentimiento para responderte."
- Reto (mín. 20 caracteres): "Cuéntanos un poco más. Con dos frases nos basta para preparar la Hora cero."

**Texto legal bajo el botón:** Usaremos tus datos solo para responder a tu solicitud. Puedes ejercer tus derechos escribiendo a hola@mobia.es.

**[IMG] opcional:** `photo-control-tower.jpg` (atenuada de fondo) — Alt: "Panel de control de operaciones."

---

## 12. Footer {neutro}

**Logo + claim:** MÖBIA · Operaciones en movimiento.

**Columna Qué hacemos:** Consultoría de operaciones · Método HECHO · Precios · MÖBIA Ecosystem · Para proveedores
**Columna Próximamente:** MÖBIA Industrial · MÖBIA Energy (texto atenuado + badge "Pronto", enlazan a `#proximamente`)
**Columna Empresa:** Pulso del sector · Preguntas frecuentes · Contacto
**Columna Contacto:** hola@mobia.es *(placeholder)* · Valencia, España

**Línea de claims (pequeña):** Hecho, no dicho. · Más capacidad. Mejor flujo. · El mapa de tu cadena de valor.

**Legal:** © 2026 MÖBIA. Todos los derechos reservados. · Aviso legal · Política de privacidad · Política de cookies
**Nota de precios:** Todos los precios se muestran sin IVA.

**Banner de cookies:** "Usamos cookies técnicas para que la web funcione y, si aceptas, cookies de análisis para mejorarla." Botones: "Aceptar" · "Rechazar" · "Configurar".

---

## Anexo A · Textos alt

| Archivo | Uso v2 | Alt |
|---------|--------|-----|
| photo-planta.jpg | Hero (fondo), #consultoria | Nave industrial con una línea naranja que marca el flujo de materiales y una diana sobre la máquina cuello de botella. |
| photo-bess.jpg | #consultoria (Energía) | Contenedores de almacenamiento de baterías en un parque energético al atardecer. |
| photo-industria-energia.jpg | Opcional en #mobia | Planta industrial y parque de baterías con paneles solares, separados por una línea azul. |
| photo-ecosystem-map.jpg | #ecosystem | Red 3D de eslabones conectados: materiales, componentes, ensamblaje y distribución. |
| photo-control-tower.jpg | #contacto (fondo) | Panel de control de operaciones. |
| photo-amr.jpg | #proximamente (miniatura) | Dos robots móviles autónomos en el pasillo de un almacén industrial. |
| photo-energy-robot.jpg | #proximamente (miniatura) | Robot de inspección y robot móvil junto a contenedores de baterías, con un dron y aerogeneradores al fondo. |
| photo-solar.jpg, photo-eolica.jpg, photo-nuclear.jpg, photo-amr-fleet.jpg, photo-cobots.jpg | **Sin uso en v2** | Reservar para cuando se lancen Industrial y Energy. |

## Anexo B · Botones (inventario v2)

Hablemos · Prueba un trimestre · Ver el método · Explora el mapa demo · Ver precios · Ver consultoría · Ver Ecosystem · Cuéntanos tu reto · Prueba un trimestre por 5.400 € · Hablemos del acompañamiento anual · Pide una demo con tu búsqueda real · Habla con nosotros sobre la API · Pide una propuesta · Activa tu ficha Platino gratis 3 meses · Consultar plazas disponibles · Ver empresas del eslabón · Avísame · Enviar mensaje

## Anexo C · Notas para el equipo (no publicar)

1. **Método HECHO:** nombre y fases son propuesta de marca de esta iteración (H Hora cero · E Ensayo · C Contraste · H Hábito · O Órbita). Comprobar disponibilidad del nombre como marca antes de registrarlo. Los entregables (Hoja Cero, Ficha de cambio, Acta de contraste, Plan de relevo, Tablero mensual) son compromisos de proceso coherentes con el plan; MÖBIA debe confirmar que los entregará así en cada encargo.
2. **Sin garantías económicas:** la web no promete ahorros, mejoras porcentuales, devoluciones ni resultados. Solo compromisos de proceso ("si no hay indicador, no empezamos", "no cerramos un hito sin evidencia"). No añadir cifras de resultado hasta tener casos autorizados.
3. **Comparativa tradicional vs. HECHO:** describe enfoques genéricos. No nombrar competidores (Improven, Ingeteam, Kompass, D&B, Resilinc u otros).
4. **"Si funciona, seguimos. Si no, te quedas con la Hoja Cero y el tablero":** es un compromiso de entregable, no de devolución. Validar con MÖBIA.
5. **Email placeholder:** `hola@mobia.es` es un marcador. Los carteles usan `hello@mobiaindustrial.com` y `hello@mobiaenergy.com`. Confirmar dominio y buzón definitivos.
6. **Precios de Ecosystem y fichas:** el plan los presenta como hipótesis de venta. Se publican como precios; MÖBIA debe confirmarlos. Platino (4 €) es el plan de entrada y Gold (12 €) el superior; valorar renombrar.
7. **No publicados a propósito:** precios modelados de intervención (18/22 k€), Flow, Care, RaaS, TAM/SAM, facturación prevista, márgenes, DAFO, dependencia del fundador y economía por hora del acompañamiento.
8. **Datos DEMO del mapa:** ficticios. Etiqueta "DEMO" siempre visible.
9. **Industrial y Energy:** comunicados solo como "Próximamente", sin fechas, precios ni submarcas (Integrate, Flow, Care, RaaS, Motion se retiran de la web hasta el lanzamiento). Las solicitudes de lista de espera deben etiquetarse en el CRM para medir interés.
10. **Pulso del sector:** verificar fecha y enlace de cada fuente antes de publicar.
11. **Sin testimonios ni logos de clientes.** Reservar espacio para "Casos" cuando existan actas de contraste publicables con permiso.
12. **Compromiso de respuesta** ("2 días laborables") pendiente de confirmar.
13. **Alias de anclas:** mantener `#operaciones`, `#metodo` e `#industrial-energy` como alias de `#consultoria`, `#hecho` y `#proximamente`.
