# Progreso de la reestructura

Registro de los pasos de `PROMPTS-CLAUDE-CODE.md`. Rama de trabajo: `reestructura` (creada desde `main`; no se ha hecho push ni despliegue).

## Paso 1 · Base y limpieza

**Hecho**
- Instalados por npm: `gsap` 3.15, `three`, `lenis` 1.3, y como desarrollo `@types/three` y `ffmpeg-static` (se aprobó su script de instalación con `npm install-scripts approve ffmpeg-static` para que baje el binario).
- `src/index.html`: sin los `<script>` del CDN de Three.js y GSAP; `lang="es"`, `<meta name="description">`, Open Graph, `twitter:card`, `theme-color` #0b0f19, `canonical` y `preconnect` a Google Fonts.
- `src/app/core/gsap.ts`: registra ScrollTrigger una sola vez y exporta `gsap`, `ScrollTrigger` y ayudas `prefersReducedMotion()`, `prefersSaveData()`, `isSlowConnection()`.
- `src/app/core/smooth-scroll.service.ts` (`SmoothScrollService`): Lenis movido por `gsap.ticker`, `lenis.on('scroll', ScrollTrigger.update)`, fuera de la zona de Angular. Con reduced-motion no se crea Lenis. Tiene `scrollToSection(id)` (descuenta la altura del menú fijo) y `scrollToTop()`. El menú, el inicio y el botón "Subir" ya lo usan.
- `src/styles.css`: quitado `scroll-behavior: smooth` (choca con Lenis) y agregadas las reglas base de Lenis.
- Quitadas las interfaces escritas a mano (`ThreeGlobal`, `GsapTimeline`, `GsapGlobal`). La intro (`anprinci`) usa ya los paquetes npm (Three.js con import dinámico para que no pese en el bundle inicial) hasta que se elimine en el Paso 2.
- Acentos corregidos en el texto visible: inicio (Técnico, operación, Pasión, administración, Inglés), habilidades, educación, proyectos, contacto, pie y `aria-label` del menú.
- Pruebas: `src/test-setup.ts` con `matchMedia`, `IntersectionObserver` y `ResizeObserver` para jsdom (GSAP los pide al registrarse), configurado en `angular.json` → `test.options.setupFiles`.

**Decisiones**
- El texto "soporte Tecnico de TIC" quedó como "soporte técnico de TIC" (minúscula a mitad de frase).
- Las líneas de terminal en inglés (comandos) no se traducen: son comandos.

**Observaciones para revisar (no cambiadas)**
- En Habilidades dice "Inglés B1" y en el inicio "Inglés (B2)". No lo toqué porque es un dato: dime cuál es el correcto.
- `projects.ts` usa la imagen `/shared/fotos/diplomas/Proyecto portafolio imagen.png`, que no existe en ninguna carpeta (la tarjeta queda sin imagen). No se usa `mediaGradient` en la plantilla, así que hoy no se nota.

**Diplomas duplicados** (comparados por contenido, md5). No se borró nada.

`angular.json` copia `public/` y además `src/app/shared/fotos` → `shared/fotos`, así que en el build ambas carpetas terminan en la misma ruta `/shared/fotos`. El código solo usa los nombres en minúscula de `public/shared/fotos/diplomas` (lista abajo) más `Serenade.jpg`, `logo-ramvar.png` y `personal.png` de `src/app/shared/fotos`.

| `src/app/shared/fotos/…` | Igual a `public/shared/fotos/…` | ¿Se usa? |
|---|---|---|
| diplomas/CCNA1.png | diplomas/preview-ccna1.png | se usa la de public |
| diplomas/CCNAITNUpdated20260428-32-hprwg2.pdf | diplomas/ccna1.pdf | se usa la de public |
| diplomas/CCNP.pdf | diplomas/ccnp.pdf | se usa la de public |
| diplomas/CCNP.png | diplomas/preview-ccnp.png | se usa la de public |
| diplomas/CEssentials.pdf | diplomas/c-essentials.pdf | se usa la de public |
| diplomas/CEssentials1Update20260730-8-3fyqs3.pdf | diplomas/c-essentials.pdf | se usa la de public |
| diplomas/CV_Darwin_Sosa.pdf | diplomas/cv-darwin-sosa.pdf | se usa la de public |
| diplomas/Certificado_Curso_Desarrollo_Web_Front-End_Con_Angular.pdf | mismo nombre y angular-frontend.pdf | se usa angular-frontend.pdf |
| diplomas/Certificado_Diplomado_Seguridad_Informática.pdf | mismo nombre y seguridad-informatica.pdf | se usa seguridad-informatica.pdf |
| diplomas/Certificado_Diplomado_en_Programación_Móvil_para_Plataforma_iOS_(IONIC).pdf | mismo nombre y movil-ios.pdf | se usa movil-ios.pdf |
| diplomas/Csenssials.png | diplomas/preview-c-essentials.png | se usa la de public |
| diplomas/Curso de Angular.png | diplomas/preview-angular-frontend.png | se usa la de public |
| diplomas/IT Essentials.png | diplomas/preview-it-essentials.png | se usa la de public |
| diplomas/ITEssentialsUpdate20260428-31-o6ydaq.pdf | diplomas/it-essentials.pdf | se usa la de public |
| diplomas/Programacion movil.png | diplomas/preview-movil-ios.png | se usa la de public |
| diplomas/Screenshot_20251126-160303.Files de Google.png | mismo nombre y certificado-fundamentos-ciberseguridad.png | se usa certificado-fundamentos-ciberseguridad.png |
| diplomas/Seguridad informatica.png | diplomas/preview-seguridad-informatica.png | se usa la de public |
| diplomas/bases de datos.png | diplomas/preview-administrador-base-datos.png | se usa la de public |
| diplomas/fundamentos-de-ciberseguridad.png | mismo nombre | sí (insignia en Educación) |
| personal.png | personal.png (también en `public/personal.png`) | sí (foto del inicio, por CSS) |

Solo en `src/app/shared/fotos`: `Serenade.jpg`, `logo-ramvar.png` (se usan en Experiencia) y `diplomas/Bases de datos.pdf` (no se usa).
Solo en `public/shared/fotos/diplomas` y sin uso: `CV Darwin Sosa.pdf` y los tres `preview-certificado-…-pdf.jpg`.

**Pendiente**
- Nada de este paso.

## Pedido aparte · Core Dental Artistic en Proyectos (11/12/2026)

- `projects.ts` / `projects.html`: nueva tarjeta "Core Dental Artistic" con el enlace al sitio (https://coredentalartistic.sosadarwin677.workers.dev/es) marcado como **enlace temporal**, y un aviso de que el repositorio es privado porque el proyecto se hizo para el consultorio y su código no es público por privacidad de la empresa.
- Tecnologías tomadas del `package.json` real de ese proyecto: Next.js, React, GSAP, Three.js, Lenis.
- Decisión: el enlace de GitHub (`github.com/dars0824/Coredentalartistic`) **no se muestra como enlace**, porque al ser privado los visitantes verían un error 404. Queda solo la nota de repositorio privado. Si lo quieres visible, se agrega en `links`.
- Las tarjetas ahora aceptan varios enlaces (`links`) y una nota (`note`). Se quitó `mediaGradient`, que no se usaba en la plantilla. El enlace de GitHub del portafolio apunta ahora al repo `Portafolio_DS`.

## Paso 2 · Inicio con video (reemplaza la intro)

**Hecho**
- Eliminados `app-anprinci`, `IntroStateService` y `models3D/intro-scene.model.ts`. El sitio se muestra completo desde que carga; `app.ts` ya no tiene estado de intro.
- `scripts/convert-videos.mjs` (`npm run videos`): convierte `hero-red.mp4` y `hero-red-movil.mp4` a `public/videos/` en MP4 H.264 (+faststart) y WebM VP9, sin audio, y saca el póster del primer cuadro y una imagen final (globo). Si un archivo pasa de 3 MB lo rehace con más compresión.

  | Archivo | MP4 | WebM | Póster | Imagen final |
  |---|---|---|---|---|
  | hero-red | 2,05 MB | 1,45 MB | 21 KB | 44 KB |
  | hero-red-movil | 2,18 MB | 1,73 MB | 25 KB | 65 KB |

- Nuevo `HeroComponent` (`components/hero`): video a pantalla completa (`autoplay muted playsinline`, `preload="metadata"`, póster). El código elige vertical u horizontal con `(orientation: portrait)` y WebM o MP4 según el navegador; si se gira la pantalla cambia de versión.
- Se reproduce una vez; al terminar congela el último cuadro en un canvas, salta al punto del bucle y funde el canvas en 0,7 s (sin salto visible). Verificado en el navegador: tras 17 s el video iba por 10,7 s, en bucle.
- El texto (kicker, nombre, rol y botones) aparece a los 8 s, con el primer scroll, si el video da error o si no arrancó en 2,5 s. El `h1` está en el HTML desde el inicio, oculto solo con opacidad. El nombre entra letra por letra con GSAP (0,93 s en total).
- Degradado oscuro abajo y a la izquierda para contraste AA del texto.
- Se pausa cuando la sección sale de pantalla (IntersectionObserver) o la pestaña se oculta.
- Con `prefers-reduced-motion` o ahorro de datos/2G: solo una imagen fija (con `NgOptimizedImage`) y el texto visible sin animación.
- La foto con su marco pasó a una franja "Sobre mí" justo después del video, dentro de la sección Inicio, con el titular, la descripción, idiomas y la terminal que ya existían.
- `index.html`: `preload` del póster correcto según orientación (ayuda al LCP).
- `.gitignore`: `/shared/videos/descartados/`.

**Decisiones**
- **Bucle desde 9,5 s y no desde 8 s.** Revisé los cuadros: entre 8 y 9,5 s todavía se ven los racks del data center entrando; desde 9,5 s solo está el globo con el escudo girando. Con un bucle de 4 s los racks reaparecerían en cada vuelta. Si prefieres exactamente 4 s, se cambia `LOOP_START` en `hero.ts`.
- Con reduced-motion/ahorro de datos se muestra la imagen **final** (el globo) en vez del primer cuadro (que es casi negro), porque es lo que acompaña al texto. El póster del primer cuadro se usa mientras carga el video.
- El texto de los botones quedó en minúscula ("Ver experiencia", "Abrir contacto").
- Los videos originales de `shared/videos` (≈80 MB) no se suben a git, solo las versiones de `public/videos`. Decide si quieres versionarlos (quizá con Git LFS).
- `.claude/skills` (43 MB con imágenes de demos) tampoco se sube a git.

## Paso 3 · Navegación por puntos

**Hecho**
- Barra de scroll nativa oculta en todo el sitio (`scrollbar-width: none` y `html::-webkit-scrollbar { display: none }`); quitados los estilos y variables de la barra menta.
- `SectionStateService` (`core/section-state.service.ts`): única fuente de la sección activa con ScrollTrigger (una zona por sección, a mitad de pantalla) y `ScrollTrigger.refresh()` cuando cambia el alto de la página (las secciones cargan con `@defer`). **El menú superior y los puntos usan el mismo servicio** (esto adelanta lo que pedía el Paso 7). Se borró `animations/section-spy.ts` y la lógica duplicada del menú (IntersectionObserver + MutationObserver + cálculo por scroll).
- `SectionRailComponent` (`layout/section-rail`), traducido de `section-rail.tsx`:
  - Fijo a la derecha y centrado; un punto por sección y 2 puntos intermedios que se encienden con el avance (ScrollTrigger escribiendo estilos en el DOM, sin signals por scroll).
  - Activo: punto más grande con brillo menta; pastilla con el nombre a la izquierda (fondo #0b0f19 al 70 % con desenfoque) que se atenúa tras 2,5 s sin scroll y vuelve al moverse, al pasar el mouse o con el foco.
  - Anillo de avance para las secciones con video fijo: las secuencias lo informan con `SectionStateService.reportPinned()` (se conecta en el Paso 4).
  - Cada punto es un `<button>` con `aria-label`, `aria-current` y foco visible; clic → Lenis.
  - Celular (< 768 px): puntos de 4 px, sin pastilla, `aria-hidden` y sin foco.
- El menú marca `aria-current` en la sección activa.
- `SmoothScrollService.scrollToSection`: al terminar el recorrido comprueba si llegó y se reajusta, porque las secciones `@defer` crecen mientras se baja. Verificado: clic en "Proyectos" desde arriba deja la sección a 79 px (alto del menú + 12).
- Entre 768 y 1300 px las secciones dejan un margen a la derecha para que los puntos no tapen las tarjetas.

## Cambio pedido · el inicio deja de estar en bucle (11/12/2026)

Pediste que el video del inicio **no** esté en bucle y que, como en Core Dental Artistic, **todos los videos avancen solo con el scroll**. Por eso el inicio pasó a usar el mismo `ScrollSequenceComponent` del Paso 4:
- Se quitó el reproductor `<video>` con bucle y fundido del Paso 2, `public/videos/` (MP4/WebM/pósteres generados en ese paso) y `scripts/convert-videos.mjs` / `npm run videos`, que ya no sirven. Eran archivos creados en esta misma sesión; no se tocó nada de `public/shared` ni de `shared/videos`.
- El nombre, el rol y los botones se ven desde el primer segundo sobre el primer cuadro (el cable de fibra) y se apartan en el primer 14 % del recorrido (quedan `inert` para que no reciban foco ocultos). Al llegar al globo (80–100 %) aparece "Soporte técnico, redes y ciberseguridad". Un indicador "Desliza para recorrer" invita a bajar.
- El recorrido del inicio dura 220 vh de scroll.

## Paso 4 · Secuencias de video con el scroll

**Hecho**
- `scripts/video-to-frames.mjs` (`npm run frames`), adaptado del de Core Dental: trabajos `hero`, `hero-movil`, `ciberseguridad`, `ciberseguridad-movil`, `gpon`, `gpon-movil`. Salida en `public/sequences/<nombre>/` (WebP, `poster-first.jpg`, `poster-last.jpg`, `manifest.json`) con el mismo límite de 12 MB (baja a 18 fps y luego a calidad 72/64 si se pasa). Escribe `src/app/shared/sequences.generated.ts` para los componentes. Se quitó el `fallback.mp4` del original porque el componente no lo usa.

  | Secuencia | Cuadros | fps | Calidad | Tamaño | MB |
  |---|---|---|---|---|---|
  | hero | 289 | 24 | 82 | 1280×720 | 9,34 |
  | hero-movil | 289 | 24 | 82 | 720×1280 | 11,07 |
  | ciberseguridad | 241 | 24 | 82 | 1280×720 | 7,91 |
  | ciberseguridad-movil | 241 | 24 | 82 | 720×1280 | 9,08 |
  | gpon | 289 | 24 | 82 | 1280×720 | 8,87 |
  | gpon-movil | 289 | 24 | 82 | 720×1280 | 9,85 |

- `ScrollSequenceComponent` (`components/scroll-sequence`), traducido de `scroll-sequence.tsx`:
  - Entradas: `desktop`, `mobile` (secuencias), `length` (vh), `ariaLabel`, `captions` (textos con tramo `from`–`to`), `priority`. Salida `progress` (0 a 1, emitida fuera de la zona de Angular).
  - Escenario `position: sticky` dentro de una pista de `length + 100` svh; canvas que dibuja el cuadro según ScrollTrigger con `scrub: 0.5`; transformación "cover".
  - `FramePlayer` (`frame-player.ts`): carga en dos pasadas (1 de cada 4 cuadros primero, el resto cuando la sección entra en pantalla), 6 descargas a la vez, empieza a una pantalla de distancia y en `requestIdleCallback`.
  - Póster mientras carga; el canvas aparece con fundido al dibujar su primer cuadro.
  - Versión vertical con `(max-aspect-ratio: 4/5)` o conexión 3G; con reduced-motion o ahorro de datos solo el póster final y los textos como lista.
  - `role="img"` y `aria-label` en el canvas.
  - Informa su avance a `SectionStateService.reportPinned()` → el anillo del punto de la sección en la navegación.
  - Los textos encima se funden por tramo escribiendo estilos en el DOM (sin signals por cuadro).
- Verificado en el navegador a 1440×900: el escenario queda fijo, a mitad de recorrido se ve el data center y al final el globo con el texto.

**Errores encontrados y corregidos**
- `.app-shell` tenía `overflow-x: hidden`, que rompe `position: sticky`: cambiado a `overflow-x: clip`.
- El contenido proyectado no recibe los estilos encapsulados del componente: se envuelve en `.seq__content` para que comparta la celda de la grilla con los textos.

**Pendiente / a decidir**
- `public/sequences` pesa unos 61 MB en total (unos 1 700 archivos) y se sube a git porque Cloudflare Pages construye desde el repositorio. Cada visitante solo baja las secuencias de su formato (horizontal o vertical) y a medida que se acerca a cada sección.

## Paso 5 · Zona Ciberseguridad

**Hecho**
- Arriba va la secuencia `ciberseguridad` (300 vh) con los tres textos, uno a la vez con fundido: "Protección de redes y equipos" (0–30 %), "Detecto, analizo y bloqueo lo que no debe entrar" (30–65 %), "Cada capa de seguridad cuenta" (65–100 %). Verificado: a 47 % se ve el segundo texto y el anillo del punto "Zona Ciberseguridad" está activo.
- Debajo, tarjetas con los certificados que ya existen en `public/shared/fotos/diplomas`: Diplomado en Seguridad Informática (ITLA), Fundamentos de Ciberseguridad (MACROSeguridad-MASEG · INFOTEP), CCNA 1 y CCNP (Cisco). Cada una abre su certificado en otra pestaña. No se agregó ninguna certificación nueva.
- La sección ocupa todo el ancho (`.section-full`) para que el video sea a pantalla completa.

**Cambio pedido: se eliminó la simulación de terminal.** El paso decía agrandarla y escribirla al entrar en pantalla; lo hice, pero luego pediste quitarla, así que la Zona Ciberseguridad quedó solo con el video y las tarjetas. **La terminal pequeña de la franja "Sobre mí" del inicio sigue ahí**: dime si también la quito.

**Errores encontrados y corregidos**
- `ScrollSequenceComponent`: si la secuencia se crea con la página ya pasada de su inicio (pasa con las secciones `@defer` al saltar con el menú), ScrollTrigger llamaba a `onUpdate` antes de que existiera la variable `tween` → error y el video no avanzaba. Corregido.
- `SmoothScrollService`: el `ScrollTrigger.refresh()` que disparan las secciones al cargar corta la animación de Lenis, así que `onComplete` no siempre llega. Ahora se comprueba con un temporizador al terminar y se reintenta hasta 4 veces. Verificado: desde arriba, clic en "Zona Ciberseguridad" deja la sección a 79 px.
- `NgOptimizedImage` no admite `sizes` en px (error NG02952): cambiado a `25vw`.
- Los estilos `.content-block` estaban copiados en 5 componentes: ahora están una sola vez en `styles.css` (Experiencia conserva su variante con desenfoque).

## Paso 6 · Redes GPON

**Hecho**
- Nueva sección `gpon` justo después de la Zona Ciberseguridad, con su propio punto en la navegación ("Redes GPON") y en el menú superior ("GPON"). Entrada agregada a `PORTFOLIO_SECTIONS`.
- Componente `GponComponent` (`components/gpon/gpon.ts`, plantilla en línea): secuencia `gpon` de 300 vh y, debajo, el párrafo pedido.
- Los porcentajes de los textos se midieron sobre los cuadros reales (video de 12 s): 0–3 s puertos de la OLT, 4–5 s la fibra sale por la bandeja, 6–7 s el splitter, 8–12 s el pasillo. Quedaron así:
  1. "También manejo redes GPON" 0–28 %
  2. "OLT: el equipo central que reparte el servicio por fibra" 28–48 %
  3. "Splitter: una fibra se divide para llegar a muchos clientes" 48–64 %
  4. "ONT: la fibra llega a cada casa u oficina" 64–100 %
- Verificado en el navegador (1440×900): al 12 %, 38 %, 56 % y 85 % se ve solo el texto que corresponde y la imagen coincide (OLT, fibra, splitter, pasillo). El clic en el punto "Redes GPON" lleva a la sección y el menú marca "GPON".

**Espera tu confirmación**
- El párrafo final: "Conozco cómo funciona una red de fibra óptica GPON, desde la OLT y sus puertos PON hasta los splitters y las ONT de los clientes, y cómo se configura y se le da soporte." No se escribió nada sobre trabajo en un ISP ni instalaciones de fibra. Si confirmas experiencia real, se agrega.

## Paso 7 · Animaciones del resto de secciones

**Hecho**
- Nueva directiva `RevealDirective` (`[appReveal]`, `directives/reveal.directive.ts`): sus hijos directos aparecen con un desplazamiento de 24 px y opacidad, en grupo con `ScrollTrigger.batch` y `stagger` de 0.08 s. No anima `filter` ni sombras. Solo oculta lo que todavía está debajo del borde inferior, así que lo que ya se ve o lo que quedó arriba al saltar con el menú no parpadea. Se usa en Habilidades, Educación, Experiencia, Proyectos, Contacto y en las tarjetas de la Zona Ciberseguridad.
- Se borró la directiva `appScrollSpy` (`directives/scroll-spy.directive.ts`) y los estilos `.reveal` de `styles.css`.
- Experiencia: `simple-parallax-js` se reemplazó por un parallax leve con ScrollTrigger (la foto, ampliada al 112 %, se mueve ±5 % dentro de su marco, `scrub: 0.6`). El zoom al pasar el mouse sigue funcionando: usa la propiedad CSS `scale` y no choca con el `transform` de GSAP. Se desinstaló `simple-parallax-js`.
- Educación: la línea de progreso de la línea de tiempo ya no usa listeners de `scroll` y `resize` propios; ahora es un tween de ScrollTrigger sobre `--timeline-progress`. El botón "Mostrar más" usa un signal y `aria-expanded` se enlaza como atributo.
- El menú superior y la navegación por puntos ya compartían un solo observador (`SectionStateService`, Paso 3).
- Con reduced-motion no se oculta ni se mueve nada; la línea de tiempo se muestra completa.
- Verificado en el navegador: las tarjetas de Habilidades bajo el borde empiezan ocultas y aparecen en cascada al hacer scroll; la línea de Educación llega a 1 al pasarla; la foto de Experiencia se desplaza.

## Pedido aparte · Menú lateral tipo Dock

Pediste cambiar el menú por un menú lateral integrado a la barra de scroll, con aumento al pasar el mouse como el Dock de macOS y un panel que se despliega al hacer clic. Esto reemplaza dos decisiones anteriores: el menú superior (Paso 7 decía mantenerlo) y la navegación por puntos del Paso 3. Se hizo porque lo pediste tú.

**Hecho**
- Nuevo `SideNavComponent` (`layout/side-nav/`), global en `app.html`. Se borraron `layout/menu` y `layout/section-rail`.
- Cerrado (escritorio): una columna de íconos de vidrio a la derecha, centrada en la pantalla, uno por sección (íconos propios en `nav-icons.ts`). Arriba, el botón de menú.
  - Al mover el mouse, el ícono bajo el cursor crece hasta 1.55× y sus vecinos menos, con caída suave como el Dock. La columna se abre lo mismo que crecen, sin que los íconos se encimen. A la izquierda aparece el nombre en un globo (con el tamaño compensado para que no crezca).
  - La sección activa lleva un punto a la derecha (como las apps abiertas en el Dock) y su nombre se ve mientras haces scroll; se atenúa tras 2.5 s quieto.
  - En la Zona Ciberseguridad y Redes GPON un anillo alrededor del ícono muestra el avance del video, como antes.
- Abierto (clic en el botón de menú): el panel se ensancha a 17 rem con "Darwin Sosa", la línea "Soporte TI · Redes · Ciberseguridad" y cada sección con ícono y nombre completo. Al elegir una sección va hacia ella y se cierra. Escape o un clic fuera también lo cierran.
- Celular: solo el botón redondo arriba a la derecha; el panel se abre encima del contenido.
- Accesibilidad:
  - El botón tiene `aria-expanded` y `aria-controls`; al abrir, el foco va a la sección activa y Escape lo devuelve al botón.
  - Cada sección es un botón con su nombre como texto y `aria-current` en la activa.
  - Con reduced-motion no hay aumento ni transiciones.
- Al no haber barra superior, el desplazamiento a cada sección ya no descuenta su alto (`--menu-height` se eliminó).
- El presupuesto de estilos por componente pasó de 4 a 6 kB de aviso, porque el CSS del menú pesa 5 kB; el error sigue en 8 kB.
- Verificado en el navegador:
  - 1440×900: aumento y globo con "Educación"; el panel abierto lleva a Proyectos y se cierra.
  - 375×812: botón y panel.
- **Ajuste pedido:** la barra de avance del video ya no es un círculo. Es un borde con la misma forma de cuadrado redondeado que el ícono (`<rect rx>` con `pathLength="100"`). Empieza arriba y avanza en el sentido del reloj. El punto de sección activa se movió un poco a la derecha para no quedar encima del borde. Verificado: al 60 % de la Zona Ciberseguridad el borde cubre la parte de arriba, el lado derecho y parte de abajo del ícono.
- **Ajuste pedido (celular):** el marco del botón de menú no coincidía con el botón: tenía esquinas más redondas y quedaba 2 px más angosto, porque el ancho no contaba el borde. Ahora las esquinas son concéntricas en celular y en escritorio (`radio del marco = 30 % del ícono + relleno`) y el ancho incluye el borde. Verificado a 375×812: marco de 53 px con el botón de 42 px centrado y la misma curva.

## Optimización y limpieza del código (pedido aparte)

**Hecho**
- Se quitó `standalone: true` del último componente que lo tenía (`FooterComponent`). El año del pie ya no usa un `signal` y un `computed` sin motivo: es una constante.
- `SmoothScrollService`: se quitó el parámetro `offset`, que siempre valía 0 desde que no hay barra superior.
- Se borraron estilos que ya no se usan (`.project-card__media`). Revisé todas las clases de CSS contra las plantillas: solo quedan `lenis-*`, que pone Lenis.
- Experiencia: la foto usa `NgOptimizedImage` (`fill` con `sizes`); el parallax sigue funcionando.
- Se desinstaló `@angular/forms` (no se usaba). `three` se mantiene porque CLAUDE.md lo fija como dependencia, aunque hoy ninguna sección lo importa.
- Antes, en esta misma reestructura: estilos `.content-block` unificados, scroll de Educación con ScrollTrigger, `showAll` como signal, directivas y servicios viejos borrados (intro, scroll-spy, menú, rail).

**No se tocó (anotado)**
- `angular.json` copia `src/app/shared/fotos` a `shared/fotos`, la misma carpeta que `public/shared/fotos`: hay fotos y diplomas duplicados (incluido el CV). No se borró nada porque las dos carpetas se despliegan y la regla pide preguntarte. Si quieres, se deja una sola.
- Imágenes que siguen con `<img>` normal: el logo de la empresa en Experiencia y la insignia y las vistas previas de los certificados en Educación. Tienen tamaño fijo por CSS y `object-fit: contain`. Pasarlas a `NgOptimizedImage` pide medidas exactas de cada archivo; queda como mejora.

## Pedido aparte · Transparencias tipo Liquid Glass

**Hecho**
- Nuevos tokens globales en `styles.css`:
  - `--glass-fill`: reflejo radial arriba a la izquierda y degradado blanco tenue.
  - `--glass-tint`, `-soft` y `-strong`: tinte oscuro para mantener el contraste del texto.
  - `--glass-edge`: borde de luz.
  - `--glass-blur`: `blur(22px) saturate(180%)`.
  - `--glass-shadow` y `-lift`: luz interior arriba, sombra suave y brillo cian al pasar el mouse.
- Se aplicaron a:
  - los bloques de sección (`.content-block`);
  - las tarjetas de Habilidades, Educación (certificados), Experiencia, Proyectos, Contacto y Zona Ciberseguridad;
  - los botones del inicio, "Ver CV", "Mostrar más" y "Subir";
  - la terminal de "Sobre mí", el pie de página y los marcadores de carga;
  - el menú lateral: barra, íconos, botón, globo con el nombre y panel abierto.
- Los botones de acción conservan su tinte cian/menta debajo del vidrio.
- Experiencia dejó de tener su propia variante de `.content-block`: ahora usa la global.
- Si el navegador no soporta `backdrop-filter`, o el sistema pide menos transparencia (`prefers-reduced-transparency`), las superficies pasan a ser casi opacas y sin desenfoque.
- Corregido de paso: la tarjeta de RAMVAR repartía el espacio sobrante entre sus filas cuando era más alta que su vecina (`align-content: start`).

## Corrección · Botones del inicio que no respondían

- Reportaste que "Ver experiencia" y "Abrir contacto" no funcionaban.
- **Causa:** en pantallas de escritorio con poca altura (por ejemplo 1390×720), el texto final de la secuencia del inicio ("Soporte técnico, redes y ciberseguridad") quedaba encima de los botones. Es invisible al principio (opacidad 0), pero recibía los clics.
- **Arreglo:** la capa de textos de `ScrollSequenceComponent` lleva `pointer-events: none`, porque es solo lectura. Esto vale para las tres secuencias.
- **Verificado a 1390×720:** el clic llega a los dos botones y "Abrir contacto" deja la sección Contacto arriba, con el menú marcándola.

## Paso 8 (parte 1): auditoría de scroll y optimización de carga

**Pedido:** el scroll daba tirones en Educación, Habilidades y las secciones con mucha información; rediseñar la barra de progreso de Educación; reducir el Liquid Glass si hacía falta.

**Cómo se midió:** Chrome sin interfaz con la CPU 4× más lenta, bajando con la rueda de Habilidades a Contacto. Se midió cada cuadro y se probó quitando un efecto a la vez (desenfoque, sombras, transiciones, fondo fijo, máscaras). Scripts en el scratchpad (`ablate.mjs`, `scrollaudit.mjs`), fuera del repo.

**Causas encontradas y arreglos:**
1. **Aparición de tarjetas** (`RevealDirective`): GSAP escribía `transform` en cada cuadro sobre tarjetas que tienen `transition: transform` para el hover, así que las dos animaciones peleaban. Ahora usa la Web Animations API sobre `opacity` y `translate`: la ejecuta el compositor, sin JavaScript por cuadro.
2. **Terminal de "Sobre mí"**: escribía letra por letra para siempre, aunque no se viera, con un ciclo de detección de cambios por letra. Ahora solo escribe mientras está en pantalla (IntersectionObserver).
3. **Inicio**: `(progress)` en la plantilla del hero marcaba la vista en cada cuadro del scroll. Ahora se suscribe desde código y no reescribe estilos si no cambian. Los textos de las secuencias tampoco se reescriben fuera de su tramo.
4. **Liquid Glass reducido**: el desenfoque real (`backdrop-filter`) se quitó de los bloques grandes (tarjetas, secciones, terminal, créditos). Solo lo mantienen el menú lateral y el botón Subir. Para mantener el contraste el tinte pasa a .6 y .48. El reflejo y el borde de luz se mantienen. También se quitó el `blur(18px)` del degradado de "Ver todo" en Educación.
5. **Fondo**: las dos auroras eran `filter: blur(80px)` animadas sin fin con `mix-blend-mode`. Ahora son degradados radiales fijos, con el mismo brillo y sin repintar.
6. **Imágenes**: las vistas previas de certificados (PNG de 170–800 KB, hasta 1587 px) ahora son WebP de hasta 1200 px en `public/img/diplomas` (46–92 KB). La insignia de MACROSeguridad bajó de 599 KB a 2 KB, Serenade.jpg pasó a `img/serenade.webp` (113 KB) y el logo de RAMVAR a WebP (22 KB). Los enlaces siguen abriendo los originales de `public/shared`; no se borró nada.

**Resultado (CPU 4×, Habilidades → Contacto):** de 32 a 42 cuadros por segundo; cuadros lentos (>20 ms) de 59 % a 31 %; tiempo de layout de 127 a 37 ms; temporizadores de 132 a 21 ms.

**Barra de progreso de Educación (rediseño):** un riel tenue con un relleno degradado cian→menta, más una cápsula brillante que sigue la "línea de lectura" (55 % de la pantalla). Cada formación tiene un punto hueco que se enciende al pasar la línea y se apaga al volver. Solo se animan `transform` (scaleY y translateY); antes se animaba una variable CSS que obligaba a recalcular estilos en cada cuadro. Con reduced-motion el riel sale lleno y la cápsula no aparece.

**Carga inicial:**
- Pósteres de las secuencias en WebP.
- Retrato `personal.webp` (11.6 KB en vez de 900 KB).
- Fuentes de Google por `<link>`, que Angular incrusta en el HTML.
- Ruta de inicio sin carga diferida.
- `robots.txt` y `sitemap.xml`.
- Los cuadros de los videos empiezan a bajar 1.5 s después del evento `load`, o al primer gesto del visitante; mientras tanto se ve el póster.

## Paso 8 (parte 2): segunda ronda contra los tirones (video del usuario)

**Pedido:** seguía habiendo tirones (con video). Quitar el Liquid Glass de todo menos el menú.

**Medición nueva:** Chrome con ventana y GPU real en la misma computadora, a 1504×860 (DPR 1.5, como la pantalla del video), haciendo el primer scroll desde arriba sin nada precargado. El video era de `localhost:4200` (`ng serve`, modo desarrollo). En ese modo hubo 27 % de cuadros lentos; en el build de producción, 2 %. El modo desarrollo es mucho más lento por diseño, así que la experiencia real se juzga con `npm run build` o con el sitio publicado.

**Arreglos:**
1. **Liquid Glass solo en el menú lateral.** Tarjetas, bloques, botones, terminal, créditos, pie y botón Subir vuelven al estilo anterior (degradados y bordes sólidos, sin `backdrop-filter`). También se quitaron los `blur()` que Experiencia ya tenía antes del vidrio. Los tokens `--glass-*` quedan solo para el menú.
2. **Secciones con `@defer` escalonadas.** Antes cada sección se dibujaba al entrar en pantalla y eso congelaba el scroll 100–180 ms (Inicio→Habilidades, Contacto, Ciberseguridad). Ahora se dibujan tras la carga, una cada 400 ms desde los 2 s, o al entrar en pantalla si eso pasa antes. Cuadros largos en el primer scroll: de 19 a 5.
3. **Certificados.** Vistas previas WebP de 1000 px (42–72 KB). Además se bajan y decodifican de a una en tiempo libre antes de llegar a ellas.
4. **Riel de Educación.** El relleno con `scaleY` y un brillo de ~4000 px de alto hacía que la GPU redibujara la capa entera (139 ms en la traza). Ahora el relleno se desliza con `translateY` dentro de la pista recortada (`overflow: hidden`), con `will-change` en el relleno y la cápsula.

**Resultado (GPU real, producción):** el peor cuadro bajó de 184 ms a 67 ms; en Educación el peor queda en 33 ms. Los cuadros lentos quedan entre 1 % y 2 %.

## Paso 8 (parte 3): auditoría final

**Barra de Educación.** Recuperó el brillo del rediseño. Como el relleno ahora se desliza en vez de escalarse, la sombra se dibuja una sola vez. La pista recorta solo arriba y abajo (`clip-path: inset(0 -20px)`) para que el brillo salga a los lados. Con GPU real queda en 1 % de cuadros lentos y el peor en 50 ms.

**Accesibilidad.** Lighthouse marcaba 95 por dos fallos. Corregidos, vuelve a 100:
- Las vistas previas de certificados repetían como `alt` el mismo texto del enlace: ahora `alt=""`, y el enlace se nombra con su leyenda.
- El enlace del logo de la empresa en Experiencia no tenía nombre accesible. Ahora es decorativo (`aria-hidden`, `tabindex="-1"`, `alt=""`) porque el nombre de la empresa al lado ya lleva al mismo sitio.

**Lighthouse (mediana de 3 corridas, build de producción servido con gzip):**

| | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| Antes, móvil (sitio publicado) | 84 | 100 | 100 | 82 | 3.6 s | 113 ms | 0.001 |
| Antes, escritorio (sitio publicado) | 98 | 100 | 100 | 82 | 0.9 s | 1 ms | 0.000 |
| Ahora, móvil | 72 | 100 | 100 | 100 | 6.0 s | 110 ms | 0.002 |
| Ahora, escritorio | 97 | 100 | 100 | 100 | 1.2 s | 26 ms | 0.002 |

Accesibilidad 100 se midió después de corregir los dos fallos; las otras columnas son de la corrida de 3+3.

**Lectura honesta del LCP móvil.** El sitio se dibuja en el navegador (sin prerender), así que el texto del inicio (`p.hero__role`) no existe hasta que corre el JavaScript. Lighthouse simula un celular lento y le cuenta todo ese trabajo como "render delay" (93 % del LCP). Con un navegador real el texto aparece junto con el primer pintado (≈0.9 s sin limitar la CPU). La versión anterior pesaba menos JavaScript (no tenía GSAP, Lenis ni las secuencias), por eso marcaba menos.

**Solución propuesta (no aplicada):** prerenderizar la página con `@angular/ssr` (`outputMode: "static"`). El HTML saldría con el texto ya escrito y el LCP bajaría a la altura del FCP. Requiere una dependencia nueva y revisar que ningún componente use `window` o `document` fuera de `afterNextRender`, así que queda para cuando se apruebe.

**Revisión visual:**
- 1440×900 y 375×812, hacia abajo y hacia arriba.
- No hay scroll horizontal en celular.
- El menú marca la sección activa en ambos sentidos.
- La barra de Educación sigue la línea de lectura y enciende los puntos.
- El botón "Mostrar más" funciona.
- No se cargan recursos de CDN externos salvo Google Fonts.

## Resumen final

**Hecho (pasos 1 a 8, en la rama `reestructura`):**
- Inicio y secciones de Ciberseguridad y GPON con video que avanza con el scroll.
- Menú lateral tipo Dock con la sección activa.
- Core Dental Artistic en Proyectos.
- Animaciones de aparición y parallax.
- Barra de progreso nueva en Educación.
- Liquid Glass solo en el menú.
- Limpieza de código y dependencias.
- Imágenes WebP.
- `robots.txt` y `sitemap.xml`.
- Auditoría de scroll: de 59 % a 1–2 % de cuadros lentos.

**Falta o queda a decisión de Darwin:**
- Paso 9 (desplegar en Cloudflare): no ejecutado, como indica el archivo de pasos. La rama tampoco se subió a GitHub.
- Prerender con `@angular/ssr` para bajar el LCP móvil (ver arriba).
- Decidir si la terminal de "Sobre mí" se quita también (se quitó la de Ciberseguridad).
- Inglés: Habilidades dice **B1** y "Sobre mí" dice **B2**. Hay que confirmar cuál es el correcto.
- Confirmar el texto del párrafo de Redes GPON.
- Decidir si se unifican las fotos duplicadas de `src/app/shared/fotos` y `public/shared/fotos`. No se borró nada.
- Decidir si se versionan los videos originales de `shared/videos` (Git LFS). Hoy no están en git.

**Cómo correrlo en local:**
- `npm install`
- `npm start` sirve el modo desarrollo en http://localhost:4200. Es más lento a propósito: no sirve para juzgar la fluidez.
- `npm run build` genera la versión de producción en `dist/Portafolio/browser`. Esa es la que se sube a Cloudflare Pages.
- `npm run frames` regenera los cuadros WebP de las secuencias a partir de `shared/videos`.
- `npm test` corre las pruebas.

## Paso 8 (parte 4): prerender y título

**Pedido:** prerenderizar para bajar el LCP en celular. Además, el título de la pestaña vuelve a ser solo "Darwin Sosa".

**Hecho:**
- Se instalaron `@angular/ssr` y `@angular/platform-server` en la misma versión que el resto (21.1.5). Hubo que fijar `@angular/router@21.1.5` porque npm intentaba subirlo a 21.2.
- `angular.json`: `"server": "src/main.server.ts"` y `"outputMode": "static"`. Archivos nuevos: `main.server.ts`, `app.config.server.ts` y `app.routes.server.ts` (todas las rutas en `RenderMode.Prerender`).
- `app.config.ts`: `provideClientHydration(withEventReplay())`. Angular reutiliza el HTML prerenderizado y reproduce los clics hechos antes de que cargue el JavaScript.
- Código preparado para correr fuera del navegador:
  - `HomeComponent` pasó de `ngAfterViewInit`/`ngOnDestroy` a `afterNextRender` + `DestroyRef`.
  - `SectionStateService.disconnect()` ya no llama a `window` si no hay temporizador.
  - El resto ya usaba `afterNextRender`.
- La salida sigue en `dist/Portafolio/browser`, con `index.html` prerenderizado (más `index.csr.html` de respaldo). No hace falta servidor y Cloudflare Pages no cambia.
- Se probó arrancar Angular después del primer pintado. Juntaba todo el trabajo en una tarea larga (TBT 675 ms) y no adelantaba el pintado, así que se descartó.
- `<title>` vuelve a "Darwin Sosa". La descripción para compartir (`og:title`) no se tocó.

**Lighthouse (mediana de 3 corridas):**

| | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| Móvil sin prerender | 72 | 100 | 100 | 100 | 6.0 s | 110 ms | 0.002 |
| Móvil con prerender | 81 | 100 | 100 | 100 | 3.1 s | 349 ms | 0 |
| Escritorio sin prerender | 97 | 100 | 100 | 100 | 1.2 s | 26 ms | 0.002 |
| Escritorio con prerender | 99 | 100 | 100 | 100 | 0.9 s | 19 ms | 0.003 |

- El LCP móvil sigue por encima de la meta de 2.5 s. Ahora el texto llega en el HTML, pero el primer pintado espera a que se ejecuten los scripts. Lighthouse simula una CPU 4× más lenta y por eso cuenta 2.6 s de "render delay". En un navegador sin limitar, el primer pintado y el LCP llegan a 0.58 s.
- Lo que queda pesado es GSAP + Angular (chunk de 283 KB).
- El TBT subió por la hidratación.
- Scroll con GPU real después del cambio: 1 % de cuadros lentos.

**Nota:** después de este cambio hay que reiniciar `npm start` si estaba corriendo, porque cambió `angular.json`.
