import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../directives/reveal.directive';

import { DIPLOMA_FILES } from '../../shared/photo-assets';
import { SEQUENCES } from '../../shared/sequences.generated';
import { ScrollSequenceComponent, type SequenceCaption } from '../scroll-sequence/scroll-sequence';

interface CyberCredential {
  title: string;
  institution: string;
  image: string;
  href: string;
}

@Component({
  selector: 'app-cybersecurity',
  imports: [ScrollSequenceComponent, NgOptimizedImage, RevealDirective],
  templateUrl: './cybersecurity.html',
  styleUrl: './cybersecurity.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CybersecurityComponent {
  protected readonly desktop = SEQUENCES.ciberseguridad;
  protected readonly mobile = SEQUENCES['ciberseguridad-movil'];
  protected readonly captions: SequenceCaption[] = [
    { text: 'Protección de redes y equipos', from: 0, to: 0.3 },
    { text: 'Detecto, analizo y bloqueo lo que no debe entrar', from: 0.3, to: 0.65 },
    { text: 'Cada capa de seguridad cuenta', from: 0.65, to: 1 }
  ];

  /** Solo los certificados que ya están en el sitio (sección Educación). */
  protected readonly credentials: readonly CyberCredential[] = [
    {
      title: 'Diplomado en Seguridad Informática',
      institution: 'ITLA',
      image: DIPLOMA_FILES.previewSeguridadInformatica,
      href: DIPLOMA_FILES.seguridadInformatica
    },
    {
      title: 'Fundamentos de Ciberseguridad',
      institution: 'MACROSeguridad-MASEG · INFOTEP',
      image: DIPLOMA_FILES.previewFundamentosCiberseguridad,
      href: DIPLOMA_FILES.fundamentosCiberseguridadCert
    },
    {
      title: 'CCNA 1: Introduction to Networks',
      institution: 'Cisco Networking Academy',
      image: DIPLOMA_FILES.previewCcna1,
      href: DIPLOMA_FILES.ccna1
    },
    {
      title: 'CCNP: Switching, Routing, and Wireless Essentials',
      institution: 'Cisco Networking Academy',
      image: DIPLOMA_FILES.previewCcnp,
      href: DIPLOMA_FILES.ccnp
    }
  ];
}
