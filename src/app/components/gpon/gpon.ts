import { ChangeDetectionStrategy, Component } from '@angular/core';

import { SEQUENCES } from '../../shared/sequences.generated';
import { ScrollSequenceComponent, type SequenceCaption } from '../scroll-sequence/scroll-sequence';

/**
 * Redes GPON. Tramos medidos sobre los cuadros reales del video (12 s):
 * 0–3 s puertos PON de la OLT · 4–5 s la fibra sale por la bandeja ·
 * 6–7 s el módulo splitter · 8–12 s el pasillo con la fibra hacia el fondo.
 */
@Component({
  selector: 'app-gpon',
  imports: [ScrollSequenceComponent],
  template: `
    <app-scroll-sequence
      [desktop]="desktop"
      [mobile]="mobile"
      [length]="300"
      [captions]="captions"
      ariaLabel="Puertos PON de una OLT con cables de fibra amarilla que recorren la bandeja, pasan por un splitter y siguen por el pasillo del data center" />

    <div class="gpon content-block">
      <header class="content-block__header">
        <p>Redes GPON</p>
        <h2>De la OLT a la ONT</h2>
      </header>
      <p class="gpon__text">
        Conozco cómo funciona una red de fibra óptica GPON, desde la OLT y sus puertos PON hasta los
        splitters y las ONT de los clientes, y cómo se configura y se le da soporte.
      </p>
    </div>
  `,
  styles: `
    .gpon {
      width: min(1180px, calc(100% - 2rem));
      margin: 2.2rem auto 0;
    }

    .gpon__text {
      margin: 0.9rem 0 0;
      max-width: 62ch;
      color: var(--text-soft);
      line-height: 1.6;
    }

    @media (min-width: 768px) and (max-width: 1300px) {
      .gpon {
        width: min(1180px, calc(100% - 6rem));
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GponComponent {
  protected readonly desktop = SEQUENCES.gpon;
  protected readonly mobile = SEQUENCES['gpon-movil'];
  protected readonly captions: SequenceCaption[] = [
    { text: 'También manejo redes GPON', from: 0, to: 0.28 },
    { text: 'OLT: el equipo central que reparte el servicio por fibra', from: 0.28, to: 0.48 },
    { text: 'Splitter: una fibra se divide para llegar a muchos clientes', from: 0.48, to: 0.64 },
    { text: 'ONT: la fibra llega a cada casa u oficina', from: 0.64, to: 1 }
  ];
}
