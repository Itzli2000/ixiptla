# Dirección visual «Vitrina»

Elegida el 2026-11-28 para el rediseño de Ixiptla. Maqueta de referencia: [`vitrina-mockup.html`](vitrina-mockup.html) (ábrela en el navegador; `?light` muestra el tema claro).

## Idea

Cada pieza se presenta como en una vitrina de museo: un objeto iluminado sobre un fondo neutro, con texto sobrio a tamaño de lectura. Lo memorable es **el objeto bajo un foco de luz**, y en las piezas con modelo, poder girarlo ahí mismo. Todo lo demás se mantiene callado.

La ficha separa **«La pieza original»** de **«Esta réplica»**. Es parte del concepto, no un aviso legal: *ixiptla* significa «representación».

## Temas (claro y oscuro, siguen al sistema)

El sitio sigue `prefers-color-scheme` cuando no hay preferencia guardada (ver `CLAUDE.md` y el script de tema en `Layout.astro`). Los dos temas son de primera clase; ninguno es un «modo alterno».

| Token | Oscuro («sala de noche») | Claro («sala de día») | Uso |
|---|---|---|---|
| `--v-bg` | `#1E1F1D` basalto | `#E9E5DC` estuco | Fondo de página |
| `--v-surface` | `#272825` | `#DDD8CD` | Superficies (fichas, chips) |
| `--v-text` | `#ECE7DB` hueso | `#22231F` | Texto principal |
| `--v-muted` | `#AAA598` | `#5A564E` | Texto secundario, claves de ficha |
| `--v-accent` | `#5FA893` jade | `#2C6B5B` jade | Enlaces, «3D», estado activo, «Esta réplica» |
| `--v-line` | `#3A3B37` | `#CBC5B8` | Reglas y bordes |
| `--v-stage-1` | `#4A4A44` | `#FFFFFF` | Centro del foco del escenario |
| `--v-stage-2` | `#2B2C29` | `#F1EEE7` | Halo del foco |
| `--v-shadow` | `rgba(0,0,0,.55)` | `rgba(60,52,40,.28)` | Sombra de contacto del objeto |

Contraste WCAG medido:
- **Oscuro:** texto 13.4:1, muted 6.7:1 (6.0:1 sobre surface), jade 5.9:1.
- **Claro:** texto 12.6:1, muted 5.8:1 (5.1:1 sobre surface), jade 5.0:1.

Todo pasa AA para texto normal. Sin opacidades encima de texto: los colores son sólidos.

Botón principal: fondo `--v-text`, texto `--v-bg` (13.4:1 en oscuro, 12.6:1 en claro). Sin degradados en botones.

## Tipografía

- **Display:** Bodoni Moda (variable, `opsz`), pesos 400–500. Para títulos de página y de pieza, nombres en la repisa y el wordmark. Mayúsculas y minúsculas normales.
- **Texto y datos:** Public Sans 400/500/600. Lectura a 17–19 px con `line-height` de 1.6–1.7. Datos de la ficha a 15 px.
- **Escala:** 14 · 15 · 17 · 19 · 22 · 36 · 58 · clamp(40–66) px para el hero.
- **Tamaño mínimo:** 14 px en todo el sitio. Nada de 8–10 px.
- **Sin etiquetas en MAYÚSCULAS con tracking.** Si un título necesita una «ceja», sobra la ceja.
- **Sin «·» uniendo metadatos.** Usa comas y puntos («Mixteca, Posclásico (900–1521 d.C.). Zaachila, Oaxaca.»).
- **Sin «→»** pegado a enlaces o botones.
- Self-host de fuentes, sin preload (ver lo medido en el PR de fuentes).

## Componentes clave

**Escenario (stage).** Ocupa todo el ancho, con un degradado radial `--v-stage-1 → --v-stage-2 → --v-bg` centrado detrás del objeto, el objeto en recorte PNG/WebP con sombra de contacto, y nada más.
- En la home el escenario mide unos 78vh e incluye el titular abajo a la izquierda y la cédula de la pieza abajo a la derecha.
- En la ficha mide unos 68vh y lleva un control segmentado «Foto / Girar en 3D» abajo al centro.
- El 3D se monta **dentro del mismo escenario**, con el mismo color de fondo, la misma luz principal, sombra de contacto (`drei ContactShadows`) y la cámara en el mismo ángulo de la foto. El cambio de foto a 3D debe sentirse continuo.

**Repisa (la colección).** Las 7 piezas en una fila (en móvil, un carrusel horizontal o una grilla de 2), a la misma escala visual y alineadas a la base. Debajo de cada una: el nombre en Bodoni y la cultura en muted, más «3D» en jade si tiene modelo. Para 7 piezas no hace falta buscador ni filtros pesados; el filtro por cultura puede quedar como chips simples en `/collection`.

**Ficha de pieza.**
1. Escenario.
2. Dos columnas, 7/5:
   - Izquierda: título en Bodoni de unos 58 px, la línea «cultura, periodo. lugar.» en muted y un párrafo de lectura de 60 a 65 caracteres por línea como máximo.
   - Derecha: la ficha en dos bloques, «La pieza original» (cultura, periodo, hallazgo, material, dimensiones, resguardo) y «Esta réplica» (origen INAH, captura por fotogrametría con Polycam, modelo 3D sí/no), cada uno como `<dl>` con claves en muted.
3. Una sección «Contexto» con el texto cultural, sin repetir los datos de la ficha.
4. Pieza anterior / siguiente. No hay «relacionadas» por cultura con 7 piezas.

**Navegación.** Logo del colibrí de Ixiptla (`src/assets/icons/logo.svg`, en `currentColor` para que siga el tema; no se reemplaza); links en Public Sans a 15 px (Colección, Sobre las réplicas, Contacto) y «ES / EN» como texto. Encima del escenario de la home va transparente; en el resto de las páginas usa `--v-bg`. Touch targets de 44 px o más.

**Footer.** El aviso de origen corto, el copyright «© Ixiptla. Sitio y modelos digitales por Ariel Molina.» y los links de navegación. Sin columnas decorativas.

## Movimiento

Hay un solo momento orquestado: al cargar la home, el foco del escenario «se enciende» (opacidad y escala del halo, unos 600 ms) y el objeto aparece con un fade de unos 300 ms. En el 3D, el auto-rotate es lento y se pausa al interactuar. Todo lo demás es instantáneo o con transiciones de unos 150 ms en hover y foco. Nada de fade-and-slide-up por sección. Se respeta `prefers-reduced-motion` (sin animación de entrada).

## Lo que se elimina del sistema actual

- El acento salmón y sus degradados.
- Las etiquetas de 8–10 px en mayúsculas.
- El personaje de «Laboratorio de Excavación Digital» y su utilería: REF/STATUS/NODO, «transmisión».
- Los radios y componentes de DaisyUI que no encajan con el sistema.
- Los grayscale y opacity en las imágenes de piezas.

## Fotografía (pendiente, fuera del código)

Las imágenes actuales son recortes PNG de 500–650 px con iluminación distinta entre sí. La vitrina las hace verse bien, pero en pantallas retina el escenario pide unos 2400 px por el lado largo.

Plan:
1. **Renders de las 4 piezas con modelo** en un estudio virtual con la misma luz que el escenario 3D: fondo neutro, luz principal a 45° y una luz rasante para el relieve. Ángulo 3/4 y frontal.
2. **Fotos de las otras 3 piezas** con la misma luz y fondo: barrido gris claro, softbox a 45°, lente de 85–105 mm, RAW con tarjeta gris.
3. Exportar en AVIF/WebP, con recorte limpio y sombra de contacto real.

Hasta que existan, se usan los PNG actuales con `<Image>` de Astro y `widths`/`sizes`.

## Pendientes técnicos que el rediseño debe resolver

Se detectaron en los PRs de fixes técnicos (#70 y #71) y caen en archivos que el rediseño va a reescribir:

- `HeroSection.astro` intercepta todos los `a[href^="#"]` con `preventDefault()` y hace scroll suave sin mover el foco. Esto rompe el skip link en la home.
- `EmptyState.astro` y `LoadingSkeleton.astro` usan `@media (prefers-color-scheme: dark)` en lugar de `[data-theme]`, y variables de DaisyUI 4 (`--b2`/`--b3`) que no existen en DaisyUI 5.
- El título del hero se corta detrás de la imagen entre 1024 y 1180 px.
- `global.css` copia los tokens a mano. Hay que reemplazarla por `@codigo-obsidiana/design-tokens@^3` (marca `ixiptla`) y, si se usa DaisyUI, por el tema de `@codigo-obsidiana/themes@^0.2`.
- El `aria-label` del visor 3D está escrito a mano en ES/EN en `src/components/three/viewerStrings.ts`; hay que moverlo a los JSON de i18n.
- El botón «Rotación automática» de la experiencia no refleja el cambio hecho con la barra espaciadora.
