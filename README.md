# 💼 Portafolio Personal - Darwin Sosa

Portafolio profesional desarrollado con Angular para mostrar mi perfil como **técnico de soporte informático, redes y futuro profesional en Ciberseguridad**.

El objetivo del proyecto es presentar mis habilidades, experiencia, certificaciones y proyectos, y facilitar el contacto con reclutadores y empresas.

## 🌐 Demo

> https://portafolio-ds.pages.dev

---

## 🚀 Características

- Inicio con un video que avanza con el scroll (secuencia de cuadros en canvas), con el contenido visible desde el primer segundo.
- Menú lateral tipo Dock: íconos que se agrandan al pasar el mouse, nombre de la sección activa, borde de avance en las secciones con video y panel desplegable con todas las secciones. En el teléfono se abre con un botón.
- Scroll suave con Lenis y barra de scroll nativa oculta.
- Secciones: Inicio y Sobre mí, Habilidades, Educación, Experiencia, Proyectos, Contacto, Zona Ciberseguridad y Redes GPON.
- Zona Ciberseguridad y Redes GPON con secuencias de video controladas por el scroll y textos sincronizados.
- Animaciones de aparición y parallax con GSAP ScrollTrigger.
- Respeta `prefers-reduced-motion` y el ahorro de datos: sin animaciones y con imágenes fijas.
- Diseño responsive (escritorio, tablet y teléfono, con videos verticales en pantallas angostas).

---

## 🛠 Tecnologías utilizadas

- Angular 21 (componentes standalone, signals, OnPush, `@defer`)
- TypeScript
- GSAP + ScrollTrigger
- Lenis
- ffmpeg (por `ffmpeg-static`) para convertir los videos en cuadros WebP
- Cloudflare Pages

---

## 📂 Estructura del proyecto

```
src/
├── app/
│   ├── components/      # secciones (hero, home, skills, education, experience, projects,
│   │                    #   contact, cybersecurity, gpon, footer) y scroll-sequence
│   ├── core/            # gsap.ts, smooth-scroll.service.ts, section-state.service.ts
│   ├── directives/      # reveal.directive.ts (aparición con ScrollTrigger)
│   ├── layout/side-nav/ # menú lateral tipo Dock
│   └── shared/          # datos de secciones, rutas de archivos y secuencias generadas
└── styles.css
public/
├── sequences/           # cuadros WebP, pósteres y manifest de cada video (generados)
└── shared/              # fotos, diplomas y CV
scripts/
└── video-to-frames.mjs  # npm run frames
shared/videos/           # videos originales (no se suben a git)
```

---

## ⚙️ Instalación

```bash
git clone https://github.com/dars0824/Portafolio_DS
cd Portafolio_DS
npm install
npm start
```

Luego abre `http://localhost:4200`.

---

## 🎞 Videos con scroll

Los videos originales van en `shared/videos/` (versión horizontal y versión `-movil` vertical). Para regenerar las secuencias:

```bash
npm run frames
```

El script convierte cada video en cuadros WebP dentro de `public/sequences/<nombre>/`, crea los pósteres y el `manifest.json`, y escribe `src/app/shared/sequences.generated.ts`. Si una secuencia pasa de 12 MB, baja a 18 cuadros por segundo o reduce la calidad.

---

## 📦 Build de producción

```bash
npm run build
```

Los archivos compilados quedan en `dist/Portafolio/browser`.

La página se **prerenderiza** en el build (`@angular/ssr` con `outputMode: "static"`). `index.html` sale con el texto ya escrito y Angular lo hidrata en el navegador. No hace falta servidor: Cloudflare Pages sigue sirviendo los archivos de esa carpeta.

El código que usa `window`, `document` u observadores tiene que ir dentro de `afterNextRender`, porque en el prerender no existen.

## 🧪 Pruebas

```bash
npm test
```

---

## 📈 Futuras mejoras

- Modo claro/oscuro.
- Versiones en español e inglés.
- Blog personal.
- Integración con GitHub API.

---

## 👨‍💻 Autor

**Darwin Alfonso Sosa Santana**

- Soporte técnico
- Redes
- Ciberseguridad
- Desarrollo frontend con Angular

---

## 📄 Licencia

Este proyecto es de uso personal y tiene fines profesionales como portafolio.
