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
