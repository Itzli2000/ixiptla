# Auditoría de textos: réplicas, no piezas originales

Fecha: 2026-11-29. Estado: **aprobada y aplicada** (2026-11-29). Además de la tabla, la cédula del escenario de la home y la línea bajo el título de la experiencia 3D empiezan con «Réplica.», y el `ItemPage` del JSON-LD se llama «Réplica de {título}».

## Por qué

Todo lo que muestra Ixiptla son **réplicas** adquiridas al INAH. Las piezas originales son patrimonio de la Nación (o de su país de origen, como la de Copán). Ningún texto debe dar a entender que el sitio tiene, muestra o adquirió piezas arqueológicas reales.

## Regla de redacción

1. Lo que el sitio muestra se llama **réplica / replica**. Nunca «pieza», «objeto» ni «artefacto» a secas cuando se habla de lo que hay en el sitio.
2. **«Pieza original / original piece»** solo aparece cuando se habla explícitamente del original y de dónde está resguardado.
3. Cada vez que se describe la pieza (cultura, periodo, hallazgo, material), queda claro que se describe **el original**, no la réplica.
4. Los nombres de las piezas (por ejemplo «Copa del Colibrí») se pueden usar como nombre, pero en la ficha el título va acompañado de «Réplica».

## Lo que ya está bien (no cambia)

- El título del sitio y la meta descripción: «Colección de Réplicas Arqueológicas Mesoamericanas».
- Hero de la home: «Réplicas que puedes girar en tus manos.»
- Textos alternativos de las fotos: «Réplica de {título}».
- La ficha, separada en «La pieza original» y «Esta réplica».
- El aviso de origen completo en «Sobre las réplicas» y el aviso corto del footer.
- El JSON-LD de la ficha: declara una réplica (`VisualArtwork`) que `isBasedOn` el original.

## Cambios propuestos

### Visibles (ES / EN)

| # | Dónde | Hoy | Propuesta |
|---|---|---|---|
| 1 | Home, subtítulo del escenario (`home.stage.subtitle`) | «Una colección de 7 piezas mesoamericanas adquiridas al INAH, 4 de ellas digitalizadas en 3D.» / «A collection of 7 Mesoamerican pieces bought from INAH…» | «7 réplicas de piezas mesoamericanas, adquiridas al INAH; 4 de ellas digitalizadas en 3D.» / «7 replicas of Mesoamerican pieces, bought from INAH; 4 of them digitized in 3D.» |
| 2 | Home, enlace del escenario (`home.stage.openPiece`) | «Ver la pieza» / «See the piece» | «Ver la réplica» / «See the replica» |
| 3 | Home, contador de la repisa (`home.shelf.count`) | «7 piezas, 4 con modelo 3D» | «7 réplicas, 4 con modelo 3D» / «7 replicas, 4 with a 3D model» |
| 4 | Home, título de la repisa y título de la colección (`home.shelf.title`, `collection.title`) | «La colección» | «La colección de réplicas» / «The replica collection» |
| 5 | Home, repisa: línea bajo cada nombre | «Mixteca» (+ «3D») | «Réplica, Mixteca» (+ «3D») / «Replica, Mixtec» |
| 6 | «Cómo se hicieron» (`home.makingOf.text`) | «…muchas fotos tomadas alrededor de la pieza…» | «…muchas fotos tomadas alrededor de cada réplica…» / «…around each replica…» |
| 7 | Colección, contador (`collection.search.countOne/Other`) | «1 pieza / 7 piezas» | «1 réplica / 7 réplicas» / «1 replica / 7 replicas» |
| 8 | Colección, estado vacío (`collection.empty.*`) | «Ninguna pieza coincide…», «…de cada pieza», «…entre las piezas de la cultura…» | «Ninguna réplica coincide…», «…de cada réplica», «…entre las réplicas de la cultura…» |
| 9 | Colección, tarjetas | Nombre + «cultura, periodo» | Nombre + «Réplica. Original: cultura, periodo» (o «Réplica de una pieza {cultura}») |
| 10 | Ficha, título (h1) | «Copa del Colibrí» | Se mantiene el nombre, con la línea de abajo empezando por «Réplica de una pieza mixteca, Posclásico (900–1521 d.C.). Original en el Museo Nacional de Antropología.» |
| 11 | Ficha, descripción larga (Markdown) | «Esta delicada vasija presenta…», «Una de las piezas más emblemáticas del Museo…» | Sin cambiar el texto curatorial: se le pone el encabezado **«Sobre la pieza original» / «About the original piece»** para que quede claro de qué habla |
| 12 | Ficha, etiqueta del escenario (`artifact.stage.label`) | «Vista de la pieza» | «Vista de la réplica» / «Replica view» |
| 13 | Ficha, paginación (`artifact.pager.*`) | «Otras piezas de la colección», «Pieza anterior / siguiente» | «Otras réplicas de la colección», «Réplica anterior / siguiente» |
| 14 | Experiencia 3D (`experience.backToPiece`) | «Volver a la ficha» / «Back to the piece» | ES se queda igual; EN «Back to the replica page» |
| 15 | 404 (`404.pieceTitle`, `404.pieceDescription`) | «Esta pieza no está en la colección», «Las siete piezas…» | «Esta réplica no está en la colección», «Las siete réplicas…» |
| 16 | Contacto (`contact.intro`, `contact.seoDescription`, `contact.aside.topics.0`) | «…una pregunta sobre las piezas…» | «…una pregunta sobre las réplicas o las piezas originales…» |
| 17 | Sobre las réplicas (`about.process.body`) | «Hoy la colección tiene 7 piezas, 4 de ellas con modelo 3D.» | «Hoy la colección tiene 7 réplicas, 4 de ellas con modelo 3D.» |
| 18 | Sobre las réplicas (`about.intro`) | «…acerca piezas mesoamericanas a más personas por medio de réplicas y modelos 3D.» | Se queda: ya dice que es por medio de réplicas |

### Metadatos (buscadores y redes sociales)

| # | Dónde | Hoy | Propuesta |
|---|---|---|---|
| 19 | `<title>` de la ficha (`seo.artifact.titleTemplate`) | «Copa del Colibrí - Mixteca \| Ixiptla» | «Réplica de Copa del Colibrí (Mixteca) \| Ixiptla» / «Copa del Colibrí replica (Mixtec) \| Ixiptla» |
| 20 | Meta description de la ficha (`seo.artifact.descriptionTemplate`) | «Descubre {title}, réplica {culture} del período {period}. {description}» (más de 160 caracteres y «del período Desconocido») | «Réplica de {title}, pieza {culture} ({period}). Original en {museum}. Modelo 3D y ficha.» Se omiten los datos desconocidos; máximo 160 caracteres |
| 21 | JSON-LD de la home (lista de la repisa) | `name: "Copa del Colibrí"` | `name: "Réplica de Copa del Colibrí"` |
| 22 | JSON-LD en `Layout.astro` (`CulturalObject`) | Código sin uso que declararía la réplica como objeto cultural con `dateCreated` = periodo del original | Borrarlo; la ficha ya tiene el JSON-LD correcto |
| 23 | JSON-LD `SearchAction` | Anuncia una búsqueda por URL que no existe | Borrarlo (también estaba en el QA) |
| 24 | `og:image:alt` y textos de imagen de redes | Revisar que digan «Réplica de…» | Igual que el texto alternativo de la foto |

### Navegación

| # | Dónde | Hoy | Propuesta |
|---|---|---|---|
| 25 | Menú «Colección» | «Colección» | Se queda; el h1 de la página dice «La colección de réplicas» (#4). Alternativa: «Réplicas» en el menú. |

## Fuera de alcance (no se toca)

- Los datos curatoriales (cultura, procedencia, fechas, resguardo): ya se verificaron con fuentes (`docs/revision-curatorial.md`).
- El texto descriptivo de cada pieza en los Markdown: solo gana el encabezado «Sobre la pieza original» (#11).
