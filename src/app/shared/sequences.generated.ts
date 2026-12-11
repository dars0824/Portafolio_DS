// Archivo generado por scripts/video-to-frames.mjs (npm run frames). No editar a mano.
import type { SequenceSource } from './sequence-source';

export const SEQUENCES = {
  hero: {
    path: '/sequences/hero',
    frames: 289,
    width: 1280,
    height: 720,
    posterFirst: '/sequences/hero/poster-first.jpg',
    posterLast: '/sequences/hero/poster-last.jpg'
  },
  'hero-movil': {
    path: '/sequences/hero-movil',
    frames: 289,
    width: 720,
    height: 1280,
    posterFirst: '/sequences/hero-movil/poster-first.jpg',
    posterLast: '/sequences/hero-movil/poster-last.jpg'
  },
  ciberseguridad: {
    path: '/sequences/ciberseguridad',
    frames: 241,
    width: 1280,
    height: 720,
    posterFirst: '/sequences/ciberseguridad/poster-first.jpg',
    posterLast: '/sequences/ciberseguridad/poster-last.jpg'
  },
  'ciberseguridad-movil': {
    path: '/sequences/ciberseguridad-movil',
    frames: 241,
    width: 720,
    height: 1280,
    posterFirst: '/sequences/ciberseguridad-movil/poster-first.jpg',
    posterLast: '/sequences/ciberseguridad-movil/poster-last.jpg'
  },
  gpon: {
    path: '/sequences/gpon',
    frames: 289,
    width: 1280,
    height: 720,
    posterFirst: '/sequences/gpon/poster-first.jpg',
    posterLast: '/sequences/gpon/poster-last.jpg'
  },
  'gpon-movil': {
    path: '/sequences/gpon-movil',
    frames: 289,
    width: 720,
    height: 1280,
    posterFirst: '/sequences/gpon-movil/poster-first.jpg',
    posterLast: '/sequences/gpon-movil/poster-last.jpg'
  }
} as const satisfies Record<string, SequenceSource>;
