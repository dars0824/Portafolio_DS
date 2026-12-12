import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../directives/reveal.directive';

interface ProjectLink {
  label: string;
  href: string;
  /** Texto para lectores de pantalla cuando el enlace abre en otra pestaña. */
  ariaLabel: string;
}

interface ProjectItem {
  title: string;
  description: string;
  technologies: string[];
  problemSolved: string;
  links: ProjectLink[];
  /** Aviso corto bajo los enlaces (por ejemplo, repositorio privado o enlace temporal). */
  note?: string;
}

@Component({
  selector: 'app-projects',
  imports: [RevealDirective],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectsComponent {
  protected readonly projects: ProjectItem[] = [
    {
      title: 'Core Dental Artistic',
      description:
        'Sitio web desarrollado para el consultorio dental Core Dental Artistic, con secciones animadas y videos que avanzan con el scroll.',
      technologies: ['Next.js', 'React', 'GSAP', 'Three.js', 'Lenis'],
      problemSolved: 'Presentar los servicios del consultorio en una experiencia web moderna.',
      links: [
        {
          label: 'Ver sitio (enlace temporal)',
          href: 'https://coredentalartistic.sosadarwin677.workers.dev/es',
          ariaLabel: 'Ver sitio de Core Dental Artistic, enlace temporal (abre en otra pestaña)'
        }
      ],
      note:
        'El enlace es temporal. El repositorio es privado: el proyecto se desarrolló para el consultorio y su código no es público por la privacidad de la empresa.'
    },
    {
      title: 'Portafolio Profesional',
      description:
        'Sitio personal enfocado en presentar experiencia en soporte TI, ciberseguridad y formación técnica.',
      technologies: ['Angular', 'GSAP', 'Lenis'],
      problemSolved: 'Centralizar perfil profesional y certificaciones en una sola experiencia web.',
      links: [
        {
          label: 'GitHub',
          href: 'https://github.com/dars0824/Portafolio_DS',
          ariaLabel: 'Repositorio del portafolio en GitHub (abre en otra pestaña)'
        }
      ]
    }
    // {
    //   title: 'Laboratorios de Ciberseguridad',
    //   description:
    //     'Prácticas técnicas para fortalecer seguridad de redes, monitoreo y respuesta inicial ante incidentes.',
    //   technologies: ['Networking', 'Windows', 'CCTV Monitoring', 'Seguridad de redes'],
    //   problemSolved: 'Mejorar capacidad operativa para detectar y resolver eventos de seguridad.',
    //   demo: 'https://www.linkedin.com/in/darwin-sosa-santana-807b0333a',
    //   github: 'https://github.com/dars0824',
    //   mediaGradient:
    //     'linear-gradient(140deg, rgba(123, 97, 255, 0.36), rgba(0, 212, 255, 0.18), rgba(11, 15, 25, 0.7))'
    // },
    // {
    //   title: 'Prácticas de Soporte e Infraestructura',
    //   description:
    //     'Evidencias de trabajo en mantenimiento preventivo, Microsoft 365, conectores RJ45/fibra y soporte onsite.',
    //   technologies: ['Microsoft 365', 'RJ45', 'Fibra Óptica', 'Mantenimiento Preventivo'],
    //   problemSolved: 'Asegurar continuidad operativa en entorno hotelero con soporte técnico integral.',
    //   demo: 'https://www.linkedin.com/in/darwin-sosa-santana-807b0333a',
    //   github: 'https://github.com/dars0824',
    //   mediaGradient:
    //     'linear-gradient(130deg, rgba(0, 255, 198, 0.3), rgba(123, 97, 255, 0.2), rgba(11, 15, 25, 0.74))'
    // }
  ];
}


