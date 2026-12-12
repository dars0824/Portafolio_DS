// Entrada para el prerender: Angular dibuja la página en el build y deja el HTML ya escrito en
// dist/Portafolio/browser/index.html (sin servidor; Cloudflare Pages sigue sirviendo archivos).
import 'zone.js/node';
import { BootstrapContext, bootstrapApplication } from '@angular/platform-browser';

import { App } from './app/app';
import { config } from './app/app.config.server';

const bootstrap = (context: BootstrapContext) => bootstrapApplication(App, config, context);

export default bootstrap;
