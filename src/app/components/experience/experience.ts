import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  NgZone,
  afterNextRender,
  inject
} from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { ScrollTrigger, gsap, prefersReducedMotion } from '../../core/gsap';
import { RevealDirective } from '../../directives/reveal.directive';

interface ExperienceLink {
  label: string;
  href: string;
}

interface ExperienceItem {
  role: string;
  company: string;
  companyWebsite?: string;
  companyLogo?: string;
  additionalLinks?: ExperienceLink[];
  period: string;
  location: string;
  impact: string;
  skills: string[];
  imageSrc?: string;
}

@Component({
  selector: 'app-experience',
  imports: [NgOptimizedImage, RevealDirective],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExperienceComponent {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly zone = inject(NgZone);
  private parallax: gsap.core.Tween[] = [];

  constructor() {
    afterNextRender(() => this.initializeParallax());
    inject(DestroyRef).onDestroy(() => this.parallax.forEach((tween) => tween.kill()));
  }

  protected readonly experience: ExperienceItem[] = [
    {
      role: 'Técnico de soporte informático',
      company: 'RAMVAR Computadoras SRL',
      companyWebsite: 'https://www.ramvar.com/',
      companyLogo: '/shared/fotos/logo-ramvar.png',
      period: 'Septiembre 2026 - Presente',
      location: 'Av. Núñez de Càceres, Santo Domingo, República Dominicana (Presencial)',
      impact:
        'Atención técnica a clientes, diagnóstico y reparación de equipos, soporte de hardware y software, mantenimiento preventivo y asistencia operativa para usuarios finales y equipos de oficina.',
      skills: [
        'Soporte técnico',
        'Mantenimiento de hardware y software',
        'Diagnóstico de equipos',
        'Instalación de software',
        'Atención al cliente',
        'Resolución de incidencias',
        'Equipos de oficina',
        'Soporte remoto',
        'Soporte a domicilio'
      ],
      imageSrc: '/shared/fotos/logo-ramvar.png'
    },
    {
      role: 'Auxiliar de sistemas',
      company: 'Best Hotels',
      companyWebsite: 'https://www.besthotels.es/en/dominican-republic.html',
      additionalLinks: [
        {
          label: 'Serenade Punta Cana Beach & Spa Resort',
          href: 'https://www.serenadepuntacana.com/'
        },
        {
          label: 'Serenade All Suites',
          href: 'https://www.serenadeallsuites.com/'
        }
      ],
      period: 'Ago 2025 - Jan 2026 (6 meses)',
      location: 'Punta Cana, La Altagracia, República Dominicana (Presencial y remoto)',
      impact:
        'Soporte técnico y administración de infraestructura TI bajo la operación de Best Hotels, con atención a propiedades hoteleras y continuidad operativa de sistemas, redes y servicios críticos.',
      skills: [
        'Aptitudes para la supervisión',
        'Windows Server',
        'Soporte técnico',
        'Seguridad de redes',
        'Networking',
        'CCTV Monitoring',
        'OLT',
        'Fiber Optic Cable',
        'Administración de Microsoft Office 365',
        'Administración de sistemas',
        'Gestión de servicios de TI',
        'Experiencia de Active Directory',
        'Respuesta ante incidentes',
        'Mantenimiento del sistema',
        'CCTV Installation',
        'Impresoras de alto volumen',
        'VLAN',
        'Conflict Resolution',
        'IP Cameras'
      ],
      imageSrc: '/shared/fotos/Serenade.jpg'
    }
  ];

  /** Parallax leve de las fotos: la imagen, un poco ampliada, se desplaza dentro de su marco. */
  private initializeParallax(): void {
    if (prefersReducedMotion()) {
      return;
    }

    this.zone.runOutsideAngular(() => {
      const images = this.host.querySelectorAll<HTMLImageElement>('.experience-card__image');
      this.parallax = Array.from(images, (image) =>
        gsap.fromTo(
          image,
          { yPercent: -5, scale: 1.12 },
          {
            yPercent: 5,
            scale: 1.12,
            ease: 'none',
            scrollTrigger: {
              trigger: image.parentElement ?? image,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6
            }
          }
        )
      );
      ScrollTrigger.refresh();
    });
  }
}
