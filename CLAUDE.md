# Portafolio de Darwin Sosa — contexto fijo

Portafolio personal de Darwin Alfonso Sosa Santana: estudiante de Ciberseguridad en ITLA, técnico de soporte informático en RAMVAR Computadoras (desde septiembre 2026) y antes auxiliar de sistemas en Best Hotels (Serenade Punta Cana). Sitio publicado en https://portafolio-ds.pages.dev (Cloudflare Pages). Repo: https://github.com/dars0824/Portafolio_DS

Los pasos de la reestructura están en `PROMPTS-CLAUDE-CODE.md`. Trabaja en modo autónomo siguiendo las reglas de ese archivo y lleva el registro en `PROGRESO.md`. Las reglas de código Angular están en `.claude/CLAUDE.md` y se siguen siempre.

## Decisiones fijas
- Angular 21 (standalone, signals, OnPush, control flow nativo). No se cambia de framework.
- GSAP + ScrollTrigger y Three.js instalados por npm (no por CDN). Lenis para el scroll suave.
- Paleta y fuentes actuales: fondo #0b0f19, cian #00d4ff, menta #00ffc6, violeta #7b61ff; Sora (títulos), Space Grotesk (texto), JetBrains Mono (detalles técnicos).
- La intro con botón "Saltar Intro" se elimina. El inicio es un video de fondo en bucle con el contenido visible desde el primer segundo.
- Barra de scroll nativa oculta y navegación lateral por puntos con el nombre de la sección activa, igual que en Core Dental Artistic.
- Videos de `shared/videos` generados con Higgsfield. **Ningún video, imagen ni texto del sitio lleva etiqueta o aviso de "generado con IA".**
- Sitio en español (`lang="es"`), con acentos correctos en todo el texto.

## Reglas
- No inventes experiencia, certificaciones, empresas, cifras ni proyectos. Usa solo lo que ya está en el código, en `public/shared` o en este archivo.
- Respeta `prefers-reduced-motion` en todas las animaciones y videos.
- No borres archivos de `public/shared` ni del CV sin preguntarme.
- No despliegues a Cloudflare sin preguntarme.
- No cambies estas decisiones fijas sin preguntarme.
