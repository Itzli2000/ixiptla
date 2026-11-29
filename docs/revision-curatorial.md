# Revisión curatorial — Colección Ixiptla

> Documento para revisión de un especialista (arqueología). Las notas A–G se contrastaron con fuentes (INAH, Museo Nacional de Antropología, museos y publicaciones académicas) y los datos del sitio se corrigieron solo cuando una fuente confiable lo respalda. Las tablas muestran los valores **actuales** (después de la corrección); cada nota ⚠️ indica el valor anterior y la resolución.
>
> Generado: 2026-11-28 · Actualizado: 2026-11-28 · Rama: `chore/disclaimer-auditoria`

## Cómo leer este documento

- **Fuente de verdad:** cada pieza vive en dos archivos Markdown, `src/content/artifacts/es/<slug>.md` y `src/content/artifacts/en/<slug>.md`. Los modelos 3D se enlazan por slug en `src/data/models.ts`.
- **Total real:** 7 piezas, 4 con modelo 3D (`colibri.glb`, `sedente.glb`, `yax.glb`, `mictlan.glb`).
- **Fuentes:** el esquema (`src/content.config.ts`) no tiene campo para fuente, bibliografía, número de inventario ni crédito, así que las fuentes se documentan aquí, en la columna "Fuente del dato".
- ⚠️ = inconsistencia o dato a confirmar. Las notas abajo de la tabla explican cada una y su **Resolución**.
- La columna **Revisión arqueólogo** indica el resultado del cotejo: ✅ verificado, ✏️ corregido (qué cambió), ❓ sin fuente confiable. Sigue abierta a las anotaciones de un especialista.

## Tabla de piezas

| # | Slug | Nombre ES / EN | Cultura | Procedencia | Periodo / fecha | Museo (original) | 3D | Fuente del dato | Revisión arqueólogo |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `hummingbird-cup` | Copa del Colibrí / Hummingbird Cup ⚠️ A | Mixteca ⚠️ A | Zaachila, Valle de Zimatlán, Oaxaca | Posclásico (900–1521 d.C.) ⚠️ A | Museo Nacional de Antropología (Ciudad de México), Sala de Culturas de Oaxaca | Sí (`colibri`) | INAH, Boletín 38 (28/01/2026): https://www.inah.gob.mx/images/boletines/2026/38/Boletin_38.pdf · Mesoweb, "Cup with a hummingbird": https://www.mesoweb.com/features/jpl/65.html · Museo Amparo, "Pendiente de colibrí": https://museoamparo.com/imprimir/4247/pendiente-de-colibri | ✏️ corregido: nombre ("Copa del Colibrí"), periodo (sin fecha 1225), descripción |
| 2 | `male-anthropomorphic-figurine` | Figurilla Antropomorfa Masculina / Male Anthropomorphic Figurine | Teotihuacán | Teotihuacán, Estado de México | Clásico (200–600 d.C.) ⚠️ B | Museo Nacional de Antropología (Ciudad de México) | Sí (`sedente`) | Lugares INAH, Teotihuacán: https://lugares.inah.gob.mx/en/node/4528 · Dimensión Antropológica (INAH), vol. 31, 2004: https://revistas.inah.gob.mx/index.php/dimension/en/article/download/6006/6865 | ✏️ corregido: apogeo en la descripción ("150-750 a.C." → "siglos IV y V d.C.") |
| 3 | `yax-pasaj-chan-yopaat` | Yax Pasaj Chan Yopaat (ambos) ⚠️ C | Maya | Copán, Honduras ⚠️ C | Clásico Tardío (reinado 763–c. 810 d.C.) ⚠️ C | Desconocido ⚠️ C | Sí (`yax`) | Wikipedia, "Yax Pasaj Chan Yopaat" (reinado 763–c. 810): https://en.wikipedia.org/wiki/Yax_Pasaj_Chan_Yopaat · Wikipedia, "Copán Altar Q": https://en.wikipedia.org/wiki/Cop%C3%A1n_Altar_Q · Mesoweb, D. Stuart: https://www.mesoweb.com/stuart/notes/Saklaktuun.pdf | ✏️ corregido: periodo (fechas del reinado), museo ("Copán Ruinas" → "Desconocido"), se quitó la traducción del nombre · ❓ objeto original sin identificar |
| 4 | `mictlantecuhtli-god-of-death` | Mictlantecuhtli, Dios de la Muerte / Mictlantecuhtli, God of Death | Mexica | Ciudad de México ⚠️ D | Posclásico Tardío (1325–1521 d.C.) | Museo Nacional de Antropología (Ciudad de México) | Sí (`mictlan`) | — (no se encontró la ficha de esta pieza) | ❓ sin fuente confiable (procedencia y dimensiones sin cambios) |
| 5 | `female-priest-figurine` | Figurilla Femenina de Jaina / Female Figurine from Jaina ⚠️ E | Maya | Jaina, Campeche | Clásico (200–900 d.C.) | Museo Nacional de Antropología (Ciudad de México) | No | Descripción propia de la pieza ("personaje femenino de alto rango social") · Gaceta UNAM, "El puesto de la mujer en la sociedad maya antigua": https://www.gaceta.unam.mx/el-puesto-de-la-mujer-en-la-sociedad-maya-antigua/ · Fichas INAH de figurillas de Jaina con títulos descriptivos (p. ej. "Sonaja en forma de mujer con elaborado atuendo", Lugares INAH; enlace hoy caído) | ✏️ corregido: nombre ("Figurilla Sacerdotisa" → "Figurilla Femenina de Jaina") |
| 6 | `obsidian-monkey-vessel` | Vasija Mono de Obsidiana / Obsidian Monkey Vessel | Mexica ⚠️ F | Texcoco, Estado de México (lugar de hallazgo) | Posclásico Tardío (1250–1500 d.C.) ⚠️ F | Museo Nacional de Antropología (Ciudad de México), Sala Mexica | No | Museo Nacional de Antropología vía Google Arts & Culture, "Mono de obsidiana" (texto de Hugo García Capistrán): https://artsandculture.google.com/asset/mono-de-obsidiana/iAF9y5Jda-2fJQ | ✏️ corregido: cultura (Acolhua → Mexica), periodo (Prehispánico → Posclásico Tardío 1250–1500 d.C.) |
| 7 | `monkey-figure` | Figura de Mono / Monkey Figure | Teotihuacán ⚠️ G | Desconocido | Desconocido | Desconocido | No | — | ❓ sin fuente confiable (cultura marcada como provisional en la descripción) |

Otros campos (material, técnica, dimensiones) por pieza:

| # | Material | Técnica | Dimensiones |
|---|---|---|---|
| 1 | Cerámica policroma | Modelado y pintado | No especificadas |
| 2 | Cerámica | Moldeado con retoque manual | 12.5 x 6.4 x 7.8 cm |
| 3 | Piedra tallada | Escultura y glifos mayas | No especificadas |
| 4 | Piedra | Tallado en piedra | 8.8 x 13.2 cm ⚠️ D |
| 5 | Cerámica | Figurilla sonaja antropomorfa | No especificadas |
| 6 | Obsidiana dorada de la Sierra de las Navajas, Hidalgo | Tallado y pulido con materiales líticos y abrasivos | No especificadas |
| 7 | Desconocido | Desconocida | Desconocidas |

> Pregunta general: ¿las dimensiones son de la pieza original o de la réplica INAH? Hoy el sitio no lo distingue. Las dimensiones no se modificaron. Referencias encontradas para originales: Copa del Colibrí 7.5 x 7.8 cm (Mesoweb); Mono de obsidiana "149 x 140 x 173" con unidad "cm" en la ficha del MNA, casi seguro milímetros (≈15 cm de alto), por lo que no se usó.
>
> El material "obsidiana dorada de la Sierra de las Navajas" (pieza 6) no aparece en la ficha del MNA, que solo dice "Obsidiana"; se dejó tal cual pero queda sin fuente verificada.

## Notas ⚠️

**A. Copa Colibrí: la llaman "maya" en el texto alternativo de la portada.**
- Los Markdown dicen `culture: "Mixteca"`, `location: "Zaachila…"`, `period: "Posclásico (1225 d.C.)"`. Esto coincide con tu tarjeta impresa.
- El alt text de la imagen principal de la home dice "Vasija ceremonial **maya** con forma de colibrí…" (`src/i18n/languages/es.json:22`) / "**Maya** ceremonial vessel…" (`en.json:22`). Hay otra copia, sin uso, en `es.json:102` / `en.json:102`.
- La descripción dice "Fue depositada en la tumba 1 de Zaachila, fechada en 1225 d.C.". El campo periodo usa una sola fecha (la de la tumba) en lugar de un rango.
- Tu tarjeta dice "Copa del colibrí"; el sitio dice "Copa Colibrí".
- Preguntas: ¿es correcto atribuirla a la cultura mixteca (o mixteca-zapoteca)? ¿1225 d.C. es la fecha de la tumba o de la pieza? ¿Nombre oficial?
- Propuesta (Fase 2, no es dato curatorial): quitar "maya" del alt text y describir la pieza sin atribuir cultura, o usar la del Markdown una vez confirmada.
- **Resolución:** El INAH (Boletín 38, 2026, sobre Roberto Gallegos, descubridor de las Tumbas I y II de Zaachila en 1962) la llama "**Copa del Colibrí**, vasija tipo códice de origen **mixteco**", exhibida en la Sala de Culturas de Oaxaca del MNA. Mesoweb la cataloga como "Mixtec, Post-Classic (900-1521 A.D.), Zaachila". El Museo Amparo la sitúa en la tumba 1 de Zaachila, Valle de Zimatlán. Cambios: título "Copa Colibrí" → "Copa del Colibrí" (EN se mantiene "Hummingbird Cup"); periodo "Posclásico (1225 d.C.)" → "Posclásico (900–1521 d.C.)"; en la descripción se quitó "fechada en 1225 d.C." (ninguna fuente respalda esa fecha ni para la tumba ni para la pieza) y se añadió que la tumba fue explorada por Roberto Gallegos en 1962 y que la copa se exhibe en la Sala de Culturas de Oaxaca. Cultura: se mantiene "Mixteca" (el INAH dice "de origen mixteco"); el contexto de Zaachila es un señorío zapoteca con alianzas mixtecas, pero la pieza misma se atribuye a la tradición mixteca, así que no se usa "mixteco-zapoteca". El alt text "maya" de la home se corrigió en el mismo PR: ahora dice "Copa en forma de colibrí, réplica de cerámica policroma" (sin atribuir cultura).

**B. Figurilla masculina teotihuacana: la descripción dice antes de Cristo.**
- `period: "Clásico (200-600 d.C.)"`.
- La descripción dice "Durante la etapa cumbre (**150-750 a.C.**)" / "(**150-750 BC**)". Teotihuacan no tuvo su apogeo antes de Cristo; probablemente debía ser d.C. Además, el rango (150-750) no coincide con el periodo (200-600).
- El modelo 3D se llama "Figura Sedente" / "Seated Figure" (`src/data/models.ts`). ¿La figura está sedente?
- **Resolución:** "150-750 a.C." era un error. Lugares INAH (Teotihuacán) indica que el apogeo de la ciudad "se alcanzó en los siglos IV y V d.C." (población máxima ca. 350–450 d.C.); Dimensión Antropológica (INAH, 2004) lo sitúa aproximadamente entre 200 y 550 d.C. La descripción ahora dice "Durante su etapa de apogeo (siglos IV y V d.C.)". El campo periodo "Clásico (200–600 d.C.)" se mantiene: es compatible con esas fuentes y contiene el apogeo. La imagen de la réplica muestra una figura sedente con las piernas cruzadas, así que el nombre del modelo 3D es coherente.

**C. Yax Pasaj Chan Yopaat.**
- El título es el nombre del gobernante, no dice qué objeto es (¿estela?, ¿escultura?, ¿altar?).
- `museum: "Copán Ruinas"` es un pueblo/sitio, no un museo. ¿Museo de Escultura Maya de Copán?
- "763 - 810 d.C." parecen ser fechas del reinado, no de la pieza.
- La traducción del nombre "Primer Amanecer del Cielo" / "First Dawn of the Sky" no tiene fuente.
- La pieza está en Honduras, pero el texto de la colección habla de "culturas precolombinas **mexicanas**" (`es.json:108`). ¿Se compró al INAH una réplica de una pieza de Copán? Confirmar el origen de esta réplica. *(El texto de la colección ya dice "culturas mesoamericanas" y el aviso de origen aclara que las piezas de otros países, como la de Copán, son patrimonio de su país de origen.)*
- **Resolución:** 763 es la fecha de entronización (9.16.12.5.17, 2 de julio de 763, registrada en el Altar Q) y c. 810 el fin aproximado de su reinado; son fechas del gobernante, no de la pieza. Periodo: "Clásico Tardío (763 - 810 d.C.)" → "Clásico Tardío (reinado 763–c. 810 d.C.)". La traducción "Primer Amanecer del Cielo" no tiene respaldo: las glosas publicadas no coinciden entre sí ("New son on the Horizon" en Wikipedia; otras listas sin fuente), así que se eliminó de la descripción. No se pudo identificar qué monumento reproduce la réplica (la imagen muestra un personaje sedente con tocado que sostiene un recipiente; no coincide con el Altar Q ni con estelas conocidas en las fuentes consultadas), por lo tanto no se puede afirmar que esté en el Museo de Escultura Maya de Copán: museo "Copán Ruinas" → "Desconocido", y la descripción ahora aclara que las fechas son del reinado y que el monumento original no se ha identificado. Se mantiene "decimosexto rey" (consistente en todas las fuentes). Sigue abierta la pregunta sobre el origen (INAH u otro proveedor) de esta réplica.

**D. Mictlantecuhtli.**
- La procedencia es solo "Ciudad de México". ¿Se conoce el lugar del hallazgo (p. ej. Templo Mayor)?
- Las dimensiones tienen solo dos medidas, sin decir cuáles son (alto × ancho?).
- **Resolución:** No se encontró una ficha del MNA ni de otra institución que corresponda a esta pieza (figura sedente esquelética con brazos cruzados y gorro cónico). Existe una escultura de Mictlantecuhtli sedente con brazos cruzados en el British Museum (arenisca, probablemente de Veracruz, 60 x 27 cm, según EcuRed y Google Arts & Culture), pero no hay base para decir que esta réplica la reproduzca y no es pieza del MNA. Procedencia "Ciudad de México" y dimensiones "8.8 x 13.2 cm" se dejan sin cambios. Solo se normalizó el guion del periodo (1325–1521).

**E. Figurilla "Sacerdotisa".**
- La descripción solo habla de un "personaje femenino de alto rango social". ¿Hay base para llamarla sacerdotisa?
- **Resolución:** No se encontró ninguna fuente que identifique esta figurilla como sacerdotisa. La propia descripción solo afirma "alto rango social", y las fichas institucionales de figurillas de Jaina usan títulos descriptivos (p. ej. INAH: "Sonaja en forma de mujer con elaborado atuendo"); el término "sacerdotisa" se aplica en la literatura a figurillas con atributos específicos (p. ej. la mujer con códice, Gaceta UNAM), que no se documentan aquí. Título: "Figurilla Sacerdotisa" → "Figurilla Femenina de Jaina" / "Female Priest Figurine" → "Female Figurine from Jaina". El slug `female-priest-figurine` no cambia. El periodo "Clásico (200–900 d.C.)" se mantiene; los entierros de Jaina se concentran en el Clásico Tardío (ca. 600–900 d.C.), pero no se precisó sin la ficha de esta pieza.

**F. Vasija Mono de Obsidiana.**
- El periodo dice solo "Prehispánico". ¿Se puede precisar (¿Posclásico Tardío?)?
- Cultura "Acolhua": ¿confirmada?
- **Resolución:** La ficha del Museo Nacional de Antropología ("Mono de obsidiana", Google Arts & Culture, texto de Hugo García Capistrán) indica: fecha 1250/1500, periodo Posclásico Tardío, "Altiplano Central, Texcoco, Edo. de México: Mexica", y la describe como una de las piezas más atractivas de la Sala Mexica. Cambios: periodo "Prehispánico" → "Posclásico Tardío (1250–1500 d.C.)"; cultura "Acolhua" → "**Mexica**" (atribución del museo que la custodia; Texcoco fue capital acolhua, pero ninguna fuente consultada atribuye la pieza a los acolhuas). La descripción ahora menciona que se exhibe en la Sala Mexica. Nota: con este cambio ya no queda ninguna pieza con cultura "Acolhua". Una nota de Rock & Gem (2021) cita a Walsh, "La vasija de obsidiana de Texcoco" (*Arqueología Mexicana*, 2004), que discute la historia de adquisición y la autenticidad de la pieza; no se pudo consultar el artículo y no se añadió nada al sitio sobre ello.

**G. Figura de Mono.**
- La cultura dice "Teotihuacán" como dato firme, pero la propia descripción dice "Posiblemente azteca o teotihuacana". Todos los demás campos son "Desconocido".
- Sugerencia: confirmar la atribución o marcarla como incierta.
- **Resolución:** No se encontró ninguna fuente para esta pieza (imagen: vasija cerámica con tapa en forma de mono con collar de cuentas). El campo `culture` debe usar uno de los valores admitidos por el código, así que se mantiene "Teotihuacán", pero la descripción ahora dice que la atribución es incierta (teotihuacana o mexica) y que la cultura indicada es provisional. Los demás campos siguen como "Desconocido".

## Inconsistencias que no son curatoriales (corregidas en el PR `chore/disclaimer-auditoria`)

- ✅ **Contadores falsos.** La home mostraba 51+ réplicas, 25+ modelos y Maya 15, Mexica 12, Mixteca 10, Acolhua 8, Teotihuacan 6, todo escrito a mano. Ahora se calculan desde la colección (`src/utils/cultures.ts`): Maya 2, Mexica 2, Teotihuacán 2, Mixteca 1; 7 piezas, 4 modelos 3D, 4 culturas.
- ~~**Versión EN a medio traducir.**~~ Resuelto: ver "Cambios en la versión en inglés".
- ✅ **Nombres de cultura con grafías distintas** ("Teotihuacán" / "Teotihuacana" / "Teotihuacan", "Mixteca" / "Mixtec"): ahora se normalizan, y el contexto cultural de las piezas teotihuacanas ya muestra texto en lugar de claves crudas.
- ✏️ **Textos de contexto cultural** (aplican a todas las piezas de una cultura, `es.json` ~258-275) tenían superlativos sin fuente ("la primera gran metrópolis de América", "la cúspide del logro artístico mesoamericano", "entre los más finos manuscritos precolombinos"). Se suavizaron en Mexica, Teotihuacan y Mixteca; conviene que el arqueólogo revise el texto final de las 5 culturas.

## Cambios en la versión en inglés

Los 7 archivos `src/content/artifacts/en/*.md` son ahora traducciones fieles de los ES (con las mismas correcciones). Convenciones:

- **Cultura:** Maya, Mexica, Acolhua, Mixtec, Teotihuacan (sin acento en inglés); en ES: Maya, Mexica, Acolhua, Mixteca, Teotihuacán.
- **Periodos:** "Classic (AD 200–600)", "Late Classic (reign AD 763–c. 810)", "Postclassic (AD 900–1521)", "Late Postclassic (AD 1325–1521)". Siempre "AD"/"BC" antes del año en inglés y "d.C." después en español; guion largo (–) en todos los rangos, en ambos idiomas.
- **Museo:** "National Museum of Anthropology (Mexico City)" ↔ "Museo Nacional de Antropología (Ciudad de México)"; "Desconocido" ↔ "Unknown".
- **Lugares y nombres propios:** se conservan con su grafía (Zaachila, Oaxaca, Jaina, Campeche, Texcoco, Sierra de las Navajas, Hidalgo, Copán, Mictlantecuhtli, Mictlán, Yax Pasaj Chan Yopaat); "Valle de Zimatlán" → "Zimatlán Valley", "Estado de México" → "State of Mexico", "Ciudad de México" → "Mexico City", "Cuenca de México" → "Basin of Mexico".
- **Valores vacíos:** "No especificadas" → "Not specified"; "Desconocido/a(s)" → "Unknown"; "lugar de hallazgo" → "findspot".
- **Material y técnica** traducidos (p. ej. "Cerámica policroma" → "Polychrome ceramic", "Moldeado con retoque manual" → "Molded with hand retouching", "Figurilla sonaja antropomorfa" → "Anthropomorphic rattle figurine").
- **Títulos:** "Copa del Colibrí" → "Hummingbird Cup"; "Figurilla Femenina de Jaina" → "Female Figurine from Jaina"; los demás sin cambios.
- **Descripciones:** traducción fiel, sin añadir afirmaciones. `slug`, `image` y `has3DModel` no cambian.
