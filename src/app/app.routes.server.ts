import { RenderMode, ServerRoute } from '@angular/ssr';

/** Todas las rutas se prerenderizan en el build (salida estática, sin servidor). */
export const serverRoutes: ServerRoute[] = [{ path: '**', renderMode: RenderMode.Prerender }];
