import type { SequenceSource } from '../../shared/sequence-source';

/** Tamaño del escenario y transformación "cover" del cuadro al escenario. */
export interface StageGeometry {
  width: number;
  height: number;
  scale: number;
  offsetX: number;
  offsetY: number;
}

export function coverGeometry(width: number, height: number, source: SequenceSource): StageGeometry {
  const scale = Math.max(width / source.width, height / source.height);
  return {
    width,
    height,
    scale,
    offsetX: (width - source.width * scale) / 2,
    offsetY: (height - source.height * scale) / 2
  };
}

/** Orden de carga: 1 de cada 4 cuadros (y el último) primero; luego los intermedios. */
function loadOrder(count: number): { coarse: number[]; fine: number[] } {
  const seen = new Uint8Array(count);
  const order: number[] = [];
  const add = (index: number): void => {
    if (index >= 0 && index < count && !seen[index]) {
      seen[index] = 1;
      order.push(index);
    }
  };
  for (let i = 0; i < count; i += 4) add(i);
  add(count - 1);
  const coarse = order.splice(0);
  for (let i = 2; i < count; i += 4) add(i);
  for (let i = 1; i < count; i += 2) add(i);
  return { coarse, fine: order };
}

const CONCURRENCY = 6;

/** Descarga los cuadros y dibuja en el canvas el más cercano al progreso actual. */
export class FramePlayer {
  private images: (HTMLImageElement | undefined)[];
  private queue: number[];
  private fine: number[];
  private inflight = 0;
  private readonly ctx: CanvasRenderingContext2D | null;
  private target = 0;
  private drawn = -1;
  private destroyed = false;
  private geometry: StageGeometry | null = null;
  private dpr = 1;

  constructor(
    private readonly source: SequenceSource,
    private readonly canvas: HTMLCanvasElement,
    private readonly onFirstDraw: () => void
  ) {
    this.images = new Array(source.frames);
    const order = loadOrder(source.frames);
    this.queue = order.coarse;
    this.fine = order.fine;
    this.ctx = canvas.getContext('2d', { alpha: false });
  }

  /** Primera pasada: 1 de cada 4 cuadros, para poder hacer scroll enseguida. */
  start(): void {
    this.pump();
  }

  /** Segunda pasada (con la sección en pantalla): el resto de los cuadros. */
  loadRest(): void {
    if (!this.fine.length) {
      return;
    }
    this.queue.push(...this.fine);
    this.fine = [];
    this.pump();
  }

  destroy(): void {
    this.destroyed = true;
    this.queue = [];
    this.fine = [];
    this.images = [];
  }

  resize(geometry: StageGeometry): void {
    this.geometry = geometry;
    // Más de 1 px de pantalla por px del cuadro no suma nitidez: máximo 2 y nunca más de lo que da el cuadro.
    this.dpr = Math.min(window.devicePixelRatio || 1, 2, Math.max(1, 1 / geometry.scale));
    this.canvas.width = Math.round(geometry.width * this.dpr);
    this.canvas.height = Math.round(geometry.height * this.dpr);
    this.drawn = -1;
    this.draw();
  }

  setProgress(progress: number): void {
    this.target = Math.round(Math.min(1, Math.max(0, progress)) * (this.source.frames - 1));
    this.draw();
  }

  private pump(): void {
    while (this.inflight < CONCURRENCY && this.queue.length) {
      this.loadNext();
    }
  }

  private url(index: number): string {
    return `${this.source.path}/${String(index + 1).padStart(4, '0')}.webp`;
  }

  private loadNext(): void {
    const index = this.queue.shift();
    if (this.destroyed || index === undefined) {
      return;
    }
    this.inflight++;
    const img = new Image();
    img.decoding = 'async';
    img.src = this.url(index);
    img
      .decode()
      .catch(() => undefined)
      .then(() => {
        this.inflight--;
        if (this.destroyed) {
          return;
        }
        if (img.naturalWidth) {
          this.images[index] = img;
          // Redibuja solo si este cuadro está más cerca del deseado que el actual.
          if (this.drawn < 0 || Math.abs(index - this.target) < Math.abs(this.drawn - this.target)) {
            this.draw();
          }
        }
        this.pump();
      });
  }

  private nearestLoaded(): number {
    const count = this.source.frames;
    for (let d = 0; d < count; d++) {
      if (this.images[this.target - d]) return this.target - d;
      if (this.images[this.target + d]) return this.target + d;
    }
    return -1;
  }

  private draw(): void {
    const g = this.geometry;
    const ctx = this.ctx;
    if (!g || !ctx) {
      return;
    }
    const index = this.nearestLoaded();
    if (index < 0 || index === this.drawn) {
      return;
    }
    const img = this.images[index];
    if (!img) {
      return;
    }
    const d = this.dpr;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(
      img,
      g.offsetX * d,
      g.offsetY * d,
      this.source.width * g.scale * d,
      this.source.height * g.scale * d
    );
    if (this.drawn < 0) {
      this.onFirstDraw();
    }
    this.drawn = index;
  }
}
