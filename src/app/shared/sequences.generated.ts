// Archivo generado por scripts/video-to-frames.mjs (npm run frames). No editar a mano.
import type { SequenceSource } from './sequence-source';

export const SEQUENCES = {
  hero: {
    path: '/sequences/hero',
    frames: 289,
    width: 1280,
    height: 720,
    posterFirst: '/sequences/hero/poster-first.webp',
    posterLast: '/sequences/hero/poster-last.webp'
  },
  'hero-movil': {
    path: '/sequences/hero-movil',
    frames: 289,
    width: 720,
    height: 1280,
    posterFirst: '/sequences/hero-movil/poster-first.webp',
    posterLast: '/sequences/hero-movil/poster-last.webp'
  },
  ciberseguridad: {
    path: '/sequences/ciberseguridad',
    frames: 241,
    width: 1280,
    height: 720,
    posterFirst: '/sequences/ciberseguridad/poster-first.webp',
    posterLast: '/sequences/ciberseguridad/poster-last.webp'
  },
  'ciberseguridad-movil': {
    path: '/sequences/ciberseguridad-movil',
    frames: 241,
    width: 720,
    height: 1280,
    posterFirst: '/sequences/ciberseguridad-movil/poster-first.webp',
    posterLast: '/sequences/ciberseguridad-movil/poster-last.webp'
  },
  gpon: {
    path: '/sequences/gpon',
    frames: 289,
    width: 1280,
    height: 720,
    posterFirst: '/sequences/gpon/poster-first.webp',
    posterLast: '/sequences/gpon/poster-last.webp'
  },
  'gpon-movil': {
    path: '/sequences/gpon-movil',
    frames: 289,
    width: 720,
    height: 1280,
    posterFirst: '/sequences/gpon-movil/poster-first.webp',
    posterLast: '/sequences/gpon-movil/poster-last.webp'
  }
} as const satisfies Record<string, SequenceSource>;
