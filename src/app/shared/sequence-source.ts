/** Una secuencia de cuadros WebP generada por `npm run frames`. */
export interface SequenceSource {
  /** Carpeta pública con 0001.webp … NNNN.webp */
  path: string;
  frames: number;
  width: number;
  height: number;
  posterFirst: string;
  posterLast: string;
}
