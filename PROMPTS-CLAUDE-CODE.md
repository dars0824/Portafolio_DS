# Portafolio Darwin Sosa — Prompts para Claude Code

Versión: 2026-12-11. Este archivo se regenera cada vez que cambian los prompts; usa siempre la última versión.

## Cómo trabajar (modo autónomo)

Claude Code: lee este archivo completo, `CLAUDE.md` y `.claude/CLAUDE.md` antes de empezar. Ejecuta los pasos en orden, del primero al último, **sin detenerte a pedir confirmación entre pasos**. Reglas para trabajar solo:

1. Lleva un registro en `PROGRESO.md` en la raíz: por cada paso anota qué hiciste, qué archivos cambiaste, qué decidiste y qué quedó pendiente.
2. Cuando un paso diga "muéstrame", "dime" o "espera mi confirmación", no te detengas: déjalo escrito en `PROGRESO.md` y sigue con el siguiente paso.
3. Si algo no está definido, toma la opción más razonable según `CLAUDE.md` y anota la decisión en `PROGRESO.md`.
4. Al terminar cada paso, corre `npm run build` (y `npm test` si hay pruebas), corrige los errores y haz un commit de git con el nombre del paso.
5. Detente y pregúntame SOLO en estos casos: antes de gastar créditos de Higgsfield o cualquier dinero; antes de borrar archivos de `public/shared` o `shared/videos`; antes de desplegar a Cloudflare; o si un error te bloquea después de intentar resolverlo de tres formas distintas. Si te detienes por un bloqueo, primero termina los demás pasos que no dependan de él.
6. Los pasos marcados como NO EJECUTAR se saltan hasta que yo los pida.
7. Al terminar el último paso, deja en `PROGRESO.md` un resumen final con lo que falta y cómo correr el sitio en local.

---

## Contexto · Estado actual (revisión del 11/12/2026)

- Angular 21 standalone con una sola ruta (`home`) que carga las secciones con `@defer`: Inicio, Habilidades, Educación, Experiencia, Proyectos, Contacto y Zona Ciberseguridad (`src/app/shared/portfolio-sections.ts`).
- `app-anprinci` es una intro de pantalla completa (partículas con Three.js + GSAP) que tapa todo el sitio hasta que termina o se pulsa "Saltar Intro". Se controla con `IntroStateService`. Esto se elimina.
- Three.js y GSAP se cargan por CDN en `src/index.html` y se usan como globales con interfaces escritas a mano. Hay que pasarlos a npm.
- `index.html` tiene `lang="en"` aunque el sitio está en español.
- La barra de scroll es visible (estilo menta en `src/styles.css`). Se cambia por navegación por puntos.
- La Zona Ciberseguridad solo tiene una terminal simulada con 5 líneas.
- Textos sin acentos en Inicio: "Tecnico", "operacion", "Pasion", "administracion".
- Hay diplomas duplicados entre `src/app/shared/fotos` y `public/shared/fotos`. No borres nada: anota en `PROGRESO.md` cuáles están duplicados y cuáles se usan.

## Contexto · Videos ya generados (carpeta `shared/videos`)

Generados con Higgsfield (Seedance 2.5, 720p, sin audio). Los prompts y los IDs de cada trabajo están en `shared/videos/PROMPTS-VIDEOS.md`. Primero se hizo la versión vertical 9:16 y la horizontal 16:9 se generó a partir de ella, para que sea la misma escena.

| Archivo | Uso | Formato |
|---|---|---|
| `hero-red.mp4` / `hero-red-movil.mp4` | Fondo del inicio (recorrido de 12 s) | 16:9 / 9:16 |
| `ciberseguridad.mp4` / `ciberseguridad-movil.mp4` | Secuencia de scroll en Zona Ciberseguridad | 16:9 / 9:16 |
| `gpon-olt.mp4` / `gpon-olt-movil.mp4` | Secuencia de scroll de redes GPON | 16:9 / 9:16 |

Ningún video lleva etiqueta de "generado con IA", ni en el video ni en el texto del sitio.

## Contexto · Skills del proyecto

Ya están copiadas en `.claude/skills` desde el proyecto de Core Dental Artistic. Quité las que son solo de React (gsap-react, threejs-react-three-fiber, vercel-react-best-practices) porque aquí usamos Angular, y también i18n porque el sitio va solo en español.

- **design-taste-frontend**: criterio de tipografía, layout y motion para que no parezca diseño genérico.
- **web-design-guidelines**: revisión de accesibilidad y UX.
- **gsap-core, gsap-timeline, gsap-scrolltrigger, gsap-plugins, gsap-utils, gsap-performance, gsap-frameworks**: skills oficiales de GreenSock. Para Angular usa lo de gsap-frameworks (crear y limpiar con `gsap.context()` en `afterNextRender` / `ngOnDestroy`, fuera de la zona de Angular).
- **threejs-*** (fundamentals, geometry, materials, lighting, textures, shaders, animation, postprocessing, performance): por si algún detalle 3D se mantiene.
- **scroll-world** y **build-threejs-scroll-worlds**: secciones con video o 3D controladas por el scroll.
- **accessibility, best-practices, core-web-vitals, performance, seo, web-quality-audit**: calidad web, peso de página y Lighthouse.

Referencia de código: el proyecto de Core Dental Artistic está en `C:\Users\sosad\Desktop\Coredentalartistic`. Ahí están `components/layout/section-rail.tsx` (navegación por puntos), `components/sequence/scroll-sequence.tsx` (video por cuadros con el scroll) y `scripts/video-to-frames.mjs` (copiado aquí como `scripts/video-to-frames.cda-original.mjs`). Están en React: tradúcelos a Angular, no los copies tal cual.

---

## Paso 1 · Base y limpieza

- Instala `gsap`, `three`, `@types/three` y `lenis` por npm. Quita los `<script>` del CDN en `src/index.html` y las interfaces escritas a mano (`ThreeGlobal`, `GsapGlobal`).
- Crea `src/app/core/gsap.ts` que registre ScrollTrigger una sola vez y un servicio `SmoothScrollService` con Lenis conectado al ticker de GSAP (`lenis.on('scroll', ScrollTrigger.update)`), corriendo fuera de la zona de Angular. Con `prefers-reduced-motion` no se activa Lenis.
- Cambia `lang="en"` por `lang="es"`, agrega `<meta name="description">`, Open Graph y `theme-color` #0b0f19.
- Corrige los acentos de todo el texto visible (Técnico, operación, Pasión, administración, etc.).
- Anota en `PROGRESO.md` la lista de diplomas duplicados entre `src/app/shared/fotos` y `public/shared/fotos`, sin borrar nada.

## Paso 2 · Inicio con video (reemplaza la intro)

- Elimina `app-anprinci`, `IntroStateService` y `models3D/intro-scene.model.ts`. El sitio se muestra completo desde que carga, sin pantalla de espera ni botón "Saltar Intro".
- Convierte `shared/videos/hero-red.mp4` y `hero-red-movil.mp4` en versiones livianas para la web con ffmpeg (`ffmpeg-static` como dependencia de desarrollo), en `public/videos/`: MP4 H.264 y WebM VP9, sin audio, `-movflags +faststart`, objetivo menos de 3 MB cada uno. Saca también un póster JPG del primer cuadro. Haz un script `npm run videos` para repetirlo.
- La sección Inicio ocupa la pantalla completa con el video de fondo (`autoplay muted playsinline`, `preload="metadata"`, póster). El video es un recorrido de 12 s: entra por un cable de fibra, cruza un data center y termina en un globo de red con un escudo. Se reproduce una vez al cargar y luego queda en bucle suave solo sobre los últimos 4 s (globo y escudo girando), con un fundido corto en el corte para que no se note el salto. El texto (kicker, nombre, rol y botones) aparece cuando el video llega al globo, más o menos a los 8 s, o enseguida si el usuario hace scroll o el video no carga. El nombre debe estar en el HTML desde el inicio (oculto solo con opacidad) para no afectar el LCP.
- Encima del video va un degradado oscuro abajo para que el texto se lea bien (contraste AA). La foto con su marco actual pasa a la parte de abajo del inicio o a una franja "Sobre mí" justo después.
- Escoge la versión vertical cuando la pantalla es vertical (`<source media>` o por código). El video se pausa cuando la sección sale de pantalla o la pestaña está oculta.
- Con `prefers-reduced-motion` o ahorro de datos se ve solo el póster.
- El nombre entra con una animación corta de GSAP (letras o líneas), no más de 1 s.
- `shared/videos/descartados` tiene versiones que no se usan: no las conviertas ni las subas al sitio, y agrégala al `.gitignore`.

## Paso 3 · Navegación por puntos (en lugar de la barra de scroll)

- Oculta la barra de scroll nativa en todo el sitio sin bloquear el scroll: `scrollbar-width: none` en `html` y `html::-webkit-scrollbar { display: none }`. Quita los estilos actuales de la barra menta.
- Crea `SectionRailComponent` en Angular, igual que `section-rail.tsx` de Core Dental:
  - Fijo a la derecha y centrado. Un punto por sección (de `PORTFOLIO_SECTIONS`) y 2 puntos intermedios tenues entre cada par, que se encienden según el avance dentro de la sección (ScrollTrigger, escribiendo estilos directo en el DOM, sin cambiar signals en cada scroll).
  - La sección activa tiene el punto más grande con brillo menta. Una pastilla a la izquierda muestra su nombre; se atenúa tras 2.5 s sin scroll y vuelve al moverse o al pasar el mouse.
  - En las secciones con video fijo (Ciberseguridad y GPON) un anillo alrededor del punto muestra el avance del video.
  - Clic en un punto lleva a la sección con Lenis. Cada punto es un `<button>` con `aria-label`, `aria-current` y foco visible.
  - En celular (< 768 px) solo puntos de 4 px indicativos, sin pastilla, `aria-hidden` (el menú es la navegación).
- Usa los colores del portafolio: puntos menta #00ffc6 sobre fondo oscuro, pastilla con fondo #0b0f19 al 70 % y desenfoque.

## Paso 4 · Secuencias de video con el scroll

- Adapta `scripts/video-to-frames.cda-original.mjs` como `scripts/video-to-frames.mjs` (`npm run frames`) con estos trabajos: `ciberseguridad`, `ciberseguridad-movil`, `gpon`, `gpon-movil`. Salida en `public/sequences/<nombre>/` (cuadros WebP, pósteres y `manifest.json`), con el mismo límite de 12 MB por secuencia.
- Crea `ScrollSequenceComponent` (inputs: nombre de la secuencia, alto de la pista en vh, etiqueta accesible) igual que `scroll-sequence.tsx`: escenario `position: sticky` dentro de una pista alta, canvas que dibuja el cuadro según el progreso de ScrollTrigger con `scrub: 0.5`, carga en dos pasadas (1 de cada 4 cuadros primero), póster mientras carga, versión vertical en pantallas verticales o conexión lenta, y solo póster con reduced-motion o ahorro de datos. El canvas lleva `role="img"` y `aria-label`.
- El componente emite el progreso (0 a 1) para que cada sección ponga sus textos encima.

## Paso 5 · Zona Ciberseguridad

- Arriba de la terminal actual va la secuencia `ciberseguridad` (unos 300vh). Encima del video, sincronizados con el progreso, aparecen estos textos cortos, uno a la vez con fundido:
  1. "Protección de redes y equipos" (0–30 %)
  2. "Detecto, analizo y bloqueo lo que no debe entrar" (30–65 %)
  3. "Cada capa de seguridad cuenta" (65–100 %)
- Después del video sigue la terminal simulada actual, más grande, con las líneas escribiéndose cuando la terminal entra en pantalla (no al cargar la página).
- Debajo, tarjetas pequeñas con lo que ya estudió y está en el sitio: Diplomado de Seguridad Informática, Fundamentos de Ciberseguridad, CCNA y CCNP (usa los certificados que ya existen en `public/shared/fotos/diplomas`). No agregues certificaciones nuevas.

## Paso 6 · Redes GPON

- Nueva sección `gpon` dentro de la Zona Ciberseguridad (o justo después, con su propio punto en la navegación: "Redes GPON"). Agrega la entrada a `PORTFOLIO_SECTIONS`.
- Secuencia `gpon` de unos 300vh con estos textos encima, sincronizados con el recorrido del video (el video empieza en los puertos PON de la OLT, sigue la fibra amarilla por la bandeja, pasa por un splitter pequeño y termina en el pasillo del data center):
  1. "También manejo redes GPON" (0–25 %, puertos de la OLT)
  2. "OLT: el equipo central que reparte el servicio por fibra" (25–50 %, la fibra sale del rack)
  3. "Splitter: una fibra se divide para llegar a muchos clientes" (50–75 %, el módulo en la bandeja)
  4. "ONT: la fibra llega a cada casa u oficina" (75–100 %, el pasillo)
  Mide las posiciones sobre los cuadros reales y ajusta los porcentajes mirando el resultado en el navegador.
- Al final, un párrafo corto: "Conozco cómo funciona una red de fibra óptica GPON, desde la OLT y sus puertos PON hasta los splitters y las ONT de los clientes, y cómo se configura y se le da soporte." **No escribas que trabajó en un ISP ni en instalaciones de fibra**: si en el futuro confirmo experiencia real, la agrego yo. Deja anotado en `PROGRESO.md` que este texto espera mi confirmación.

## Paso 7 · Animaciones del resto de secciones

- Cambia la directiva `appScrollSpy` / clase `.reveal` por animaciones con ScrollTrigger (entrada con desplazamiento corto y opacidad, en grupo con `stagger`), sin animar `filter` ni sombras grandes.
- En Experiencia reemplaza `simple-parallax-js` por un parallax leve con ScrollTrigger y quita la dependencia.
- Mantén el menú superior actual y sincroniza su sección activa con la misma lógica de la navegación por puntos (un solo observador para los dos).
- Todo con reduced-motion se muestra fijo, sin animación.

## Paso 8 · Auditoría final

- Usa las skills web-quality-audit, accessibility, core-web-vitals y seo. Corre Lighthouse en el build de producción (`ng build` y un servidor estático) en celular y escritorio, 3 corridas, y anota la mediana de LCP, TBT, CLS y las 4 puntuaciones en `PROGRESO.md`, antes y después.
- Metas: accesibilidad 100, LCP menor de 2.5 s en celular, CLS menor de 0.1, nada se carga de un CDN externo salvo las fuentes de Google.
- Revisa en el navegador a 1440×900 y 375×812 que el video del inicio, las dos secuencias y la navegación por puntos funcionan, hacia adelante y hacia atrás.
- Actualiza el `README.md` con las nuevas secciones, los comandos `npm run videos` y `npm run frames`, y quita de "Futuras mejoras" lo que ya se hizo.

## Paso 9 · Desplegar en Cloudflare Pages — NO EJECUTAR hasta que lo pida

- Revisa que `public/videos` y `public/sequences` tengan cabeceras de caché largas (`_headers` con `Cache-Control: public, max-age=31536000, immutable`) y versión en la URL.
- Haz el build y despliega a https://portafolio-ds.pages.dev solo cuando yo lo pida.
