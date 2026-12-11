import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  Injector,
  NgZone,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild
} from '@angular/core';
import { ScrollTrigger, gsap, prefersReducedMotion } from '../../core/gsap';
import { RevealDirective } from '../../directives/reveal.directive';
import { DIPLOMA_FILES, type DiplomaPhoto } from '../../shared/photo-assets';

interface EducationEntry {
  institution: string;
  program: string;
  period: string;
  details: string;
  skills: string[];
  badge?: {
    src: string;
    alt: string;
  };
  credentials?: DiplomaPhoto[];
}

/** Línea de lectura: la cápsula del riel va a esta altura de la pantalla (55 % desde arriba). */
const READING_LINE = 'top 55%';

@Component({
  selector: 'app-education',
  imports: [RevealDirective],
  templateUrl: './education.html',
  styleUrl: './education.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EducationComponent {
  private readonly timelineList = viewChild<ElementRef<HTMLOListElement>>('timelineList');
  private readonly rail = viewChild<ElementRef<HTMLElement>>('rail');
  private readonly zone = inject(NgZone);
  private readonly injector = inject(Injector);
  private progress?: gsap.core.Timeline;
  private dotTriggers: ScrollTrigger[] = [];

  protected readonly showAll = signal(false);
  protected readonly timelineToShow = computed(() =>
    this.showAll() ? this.timeline : this.timeline.slice(0, 5)
  );

  constructor() {
    afterNextRender(() => {
      this.initializeProgress();
      this.bindDots();
      this.warmUpCertificates();
    });
    inject(DestroyRef).onDestroy(() => {
      this.progress?.scrollTrigger?.kill();
      this.progress?.kill();
      this.dotTriggers.forEach((trigger) => trigger.kill());
    });
  }

  protected toggleShowAll(): void {
    this.showAll.update((value) => !value);
    // Cambian los elementos de la lista: se vuelven a enlazar sus puntos tras el render.
    afterNextRender(
      () => {
        this.bindDots();
        this.warmUpCertificates();
      },
      { injector: this.injector }
    );
  }

  protected readonly timeline: EducationEntry[] = [
    {
      institution: 'Instituto Tecnológico de las Américas (ITLA)',
      program: 'Tecnólogo en Ciberseguridad',
      period: 'Ene 2026 - Dic 2028 | Issued Dic 2028',
      details: 'Formación en seguridad de sistemas, redes y protección de información.',
      skills: ['Seguridad de redes', 'Seguridad de la información', 'Ciberseguridad', 'Networking']
    },
    {
      institution: 'Cisco Networking Academy',
      program: 'IT Essentials: PC Hardware and Software',
      period: 'Ene 2026 - Apr 2026 | Issued Apr 2026',
      details: 'Formación en manejo correcto de TI y fundamentos de protección de sistemas.',
      skills: ['Seguridad de redes', 'Mantenimiento de hardware', 'Operaciones de Tickets', 'Windows Server'],
      credentials: [
        {
          src: DIPLOMA_FILES.previewItEssentials,
          href: DIPLOMA_FILES.itEssentials,
          alt: 'Certificado IT Essentials - Cisco Networking Academy',
          type: 'image'
        }
      ]
    },
    {
      institution: 'Cisco Networking Academy',
      program: 'CCNA 1: Introduction to Networks',
      period: 'Ene 2026 - Apr 2026 | Issued Apr 2026',
      details: 'Formación en fundamentos de redes y seguridad de sistemas en red.',
      skills: ['Seguridad de redes', 'Networking', 'Configuración de routers y switches', 'Redes LAN/WAN'],
      credentials: [
        {
          src: DIPLOMA_FILES.previewCcna1,
          href: DIPLOMA_FILES.ccna1,
          alt: 'Certificado CCNA 1 - Cisco Networking Academy',
          type: 'image'
        }
      ]
    },
    {
      institution: 'Cisco Networking Academy',
      program: 'CCNP: Switching, Routing, and Wireless Essentials',
      period: 'Apr 2026 - Ago 2026 | Issued Ago 2026',
      details: 'Formación en configuración de redes y seguridad de sistemas en red.',
      skills: ['Seguridad de redes', 'Networking', 'Configuración de routers y switches', 'Redes LAN/WAN'],
      credentials: [
        {
          src: DIPLOMA_FILES.previewCcnp,
          href: DIPLOMA_FILES.ccnp,
          alt: 'Certificado CCNP - Cisco Networking Academy',
          type: 'image'
        }
      ]
    },
    {
      institution: 'Cisco Networking Academy',
      program: 'C++ Essentials',
      period: 'Apr 2026 - Ago 2026 | Issued Ago 2026',
      details: 'Formación en fundamentos de programación y desarrollo de software.',
      skills: ['Programación en C++', 'Desarrollo de software', 'Algoritmos y estructuras de datos'],
      credentials: [
        {
          src: DIPLOMA_FILES.previewCPlusPlus,
          href: DIPLOMA_FILES.cPlusPlus,
          alt: 'Certificado C++ Essentials - Cisco Networking Academy',
          type: 'image'
        }
      ]
    },
    {
      institution: 'Fundación Carlos Slim',
      program: 'Administrador de bases de datos',
      period: 'Apr 2026 - Ago 2026 | Issued Ago 2026',
      details: 'Formación en administración de bases de datos y seguridad de la información.',
      skills: ['Administración de bases de datos', 'SQL', 'SQL Server'],
      credentials: [
        {
          src: DIPLOMA_FILES.previewAdministradorBasesDatos,
          href: DIPLOMA_FILES.administradorBasesDatos,
          alt: 'Certificado Administrador de Bases de Datos - Fundación Carlos Slim',
          type: 'image'
        }
      ]

    },
    {
      institution: 'ITLA',
      program:
        'Diplomado en Seguridad Informática',
      period: 'Apr 2025 - Jun 2025',
      details: 'Formación en seguridad informática aplicada y fundamentos de protección de sistemas.',
      skills: ['Seguridad de redes', 'Software Development', 'Seguridad de la información', 'HTML'],
      credentials: [
        {
          src: DIPLOMA_FILES.previewSeguridadInformatica,
          href: DIPLOMA_FILES.seguridadInformatica,
          alt: 'Certificado Diplomado Seguridad Informática - ITLA',
          type: 'image'
        }
      ]
    },
    {
      institution: 'ITLA',
      program: 'Certificado de Desarrollo Web Front-End con Angular',
      period: 'Jan 2025 - Mar 2025',
      details: 'Formación en desarrollo frontend moderno con Angular y diseño de interfaces web.',
      skills: [
        'Desarrollo web',
        'Software Development',
        'AngularJS',
        'Web Development',
        'Angular CLI',
        'Diseño de interfaces web',
        'HTML',
        'Angular Material'
      ],
      credentials: [
        {
          src: DIPLOMA_FILES.previewAngularFrontend,
          href: DIPLOMA_FILES.angularFrontend,
          alt: 'Certificado Curso Desarrollo Web Front-End con Angular - ITLA',
          type: 'image'
        }
      ]
    },
    {
      institution: 'ITLA',
      program: 'Diplomado en Programación Móvil IOS',
      period: 'Oct 2024 - Dec 2024',
      details: 'Base técnica en desarrollo móvil y componentes clave del ecosistema de aplicaciones.',
      skills: [
        'Desarrollo de aplicaciones para iPhone',
        'Desarrollo web',
        'Software Development',
        'AngularJS',
        'Angular CLI',
        'HTML',
        'Desarrollo de aplicaciones móviles',
        'Angular Material'
      ],
      credentials: [
        {
          src: DIPLOMA_FILES.previewProgramacionMovilIos,
          href: DIPLOMA_FILES.programacionMovilIos,
          alt: 'Certificado Diplomado en Programación Móvil para Plataforma iOS',
          type: 'image'
        }
      ]
    },
    {
      institution: 'INFOTEP',
      program:
        'Certificado en Operaciones básicas de programas de oficina, Computer and Information Sciences and Support Services',
      period: 'Aug 2024 - Oct 2024',
      details: 'Entrenamiento en herramientas de oficina y soporte operativo para entornos profesionales.',
      skills: [
        'Microsoft Outlook',
        'Revisión de documentos',
        'Microsoft Office',
        'Ciencias de la computación',
        'Microsoft PowerPoint',
        'Dispositivos móviles',
        'Microsoft Word',
        'Microsoft Excel',
        'Equipos informáticos'
      ]
    },
    {
      institution: 'Universidad APEC',
      program: 'Inglés Intermedio',
      period: '2023 - 2024',
      details: 'Formación adicional orientada en la comunicación y comprensión del idioma ingles.',
      skills: ['Inglés B2', 'Comprensión de lectura', 'Comprensión auditiva', 'Expresión oral', 'Expresión escrita']
    },
    {
      institution: 'NIAERD',
      program: 'Excel Intermedio',
      period: 'Formación registrada en CV',
      details: 'Capacitación en manejo intermedio de hojas de cálculo para tareas operativas y de soporte.',
      skills: ['Excel Intermedio', 'Análisis de datos', 'Productividad']
    },
    {
      institution: 'LinkedIn',
      program: 'Microsoft 365: Administration',
      period: 'Issued Dec 2025',
      details: 'Licencia y certificación enfocada en administración de Microsoft 365 y servicios cloud.',
      skills: ['Microsoft 365 and Cloud Administration']
    },
    {
      institution: 'MACROSeguridad-MASEG -- INFOTEP',
      program: 'Fundamentos de Ciberseguridad',
      period: 'Sep 2025 - Nov 2025 | Issued Nov 2025',
      details:
        'Diplomado y certificación orientados a operaciones de infraestructura, redes y buenas prácticas de soporte.',
      skills: [
        'Seguridad de redes',
        'Configuración y administración de redes empresariales básicas',
        'Ensamblaje de equipos',
        'Virtualización de maquinas y servidores',
        'Impresoras',
        'Soporte operativo',
        'Seguridad base'
      ],
      badge: {
        src: DIPLOMA_FILES.fundamentosCiberseguridadBadge,
        alt: 'Insignia Fundamentos de Ciberseguridad'
      },
      credentials: [
        {
          src: DIPLOMA_FILES.previewFundamentosCiberseguridad,
          href: DIPLOMA_FILES.fundamentosCiberseguridadCert,
          alt: 'Certificado Fundamentos de Ciberseguridad - MACROSeguridad',
          type: 'image'
        }
      ]
    }
  ];

  /**
   * El riel se llena hasta la línea de lectura (55 % de la pantalla) y la cápsula la sigue: empieza
   * cuando el inicio de la lista llega a esa línea y termina cuando llega su final.
   */
  private initializeProgress(): void {
    const list = this.timelineList()?.nativeElement;
    const rail = this.rail()?.nativeElement;
    const fill = rail?.querySelector<HTMLElement>('.timeline__fill');
    const head = rail?.querySelector<HTMLElement>('.timeline__head');
    if (!list || !rail || !fill || !head) {
      return;
    }

    if (prefersReducedMotion()) {
      gsap.set(fill, { y: 0, yPercent: 0 });
      return;
    }

    this.zone.runOutsideAngular(() => {
      this.progress = gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: list,
            start: READING_LINE,
            end: 'bottom 55%', // el final de la lista en la misma línea
            scrub: 0.3,
            invalidateOnRefresh: true
          }
        })
        .fromTo(fill, { y: 0, yPercent: -100 }, { y: 0, yPercent: 0 }, 0)
        .fromTo(head, { y: 0 }, { y: () => rail.offsetHeight }, 0);
    });
  }

  /** Cada punto se enciende cuando la línea de lectura lo pasa (y se apaga al volver). */
  private bindDots(): void {
    this.dotTriggers.forEach((trigger) => trigger.kill());
    this.dotTriggers = [];
    const list = this.timelineList()?.nativeElement;
    if (!list) {
      return;
    }

    const items = Array.from(list.querySelectorAll<HTMLElement>('.timeline__item'));
    if (prefersReducedMotion()) {
      items.forEach((item) => item.classList.add('is-reached'));
      return;
    }

    this.zone.runOutsideAngular(() => {
      this.dotTriggers = items.map((item) =>
        ScrollTrigger.create({
          trigger: item.querySelector('.timeline__dot') ?? item,
          start: READING_LINE,
          onEnter: () => item.classList.add('is-reached'),
          onLeaveBack: () => item.classList.remove('is-reached')
        })
      );
    });
  }

  /**
   * Las vistas previas de los certificados se bajan y decodifican de a una en tiempo libre, antes
   * de llegar a ellas: decodificarlas justo al aparecer congelaba el scroll unos 150 ms.
   */
  private warmUpCertificates(): void {
    const images = Array.from(
      this.timelineList()?.nativeElement.querySelectorAll<HTMLImageElement>('img.timeline__credential-preview') ?? []
    ).filter((image) => !image.dataset['warm']);
    const idle = (callback: () => void): void => {
      if (typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(callback, { timeout: 2000 });
      } else {
        window.setTimeout(callback, 200);
      }
    };
    const next = (): void => {
      const image = images.shift();
      if (!image) {
        return;
      }
      image.dataset['warm'] = '1';
      image.loading = 'eager';
      image
        .decode()
        .catch(() => undefined)
        .finally(() => idle(next));
    };
    this.zone.runOutsideAngular(() => idle(next));
  }

  protected credentialPreviewSrc(credential: DiplomaPhoto): string {
    return credential.src ?? '';
  }
}
