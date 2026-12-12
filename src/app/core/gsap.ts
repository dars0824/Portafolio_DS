import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Se registra una sola vez: los módulos de ES se evalúan una única vez por carga.
gsap.registerPlugin(ScrollTrigger);

/** true si el usuario pidió reducir el movimiento (se lee en el momento, no se guarda). */
export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

function connection(): NetworkInformationLike | undefined {
  if (typeof navigator === 'undefined') {
    return undefined;
  }
  return (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
}

/** Ahorro de datos activado o conexión 2G: solo pósteres, sin videos. */
export function prefersSaveData(): boolean {
  const info = connection();
  return !!info && (info.saveData === true || /(^|-)2g$/.test(info.effectiveType ?? ''));
}

/** Conexión 3G o peor: se usan las versiones verticales, más livianas. */
export function isSlowConnection(): boolean {
  const info = connection();
  return !!info && /(^|-)(2g|3g)$/.test(info.effectiveType ?? '');
}

export { gsap, ScrollTrigger };
