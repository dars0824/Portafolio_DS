import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../directives/reveal.directive';

interface SkillCard {
  name: string;
  level: number;
  domain: string;
  note: string;
}

@Component({
  selector: 'app-skills',
  imports: [RevealDirective],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SkillsComponent {
  protected readonly skills: SkillCard[] = [
    {
      name: 'Soporte al Usuario',
      level: 92,
      domain: 'Mesa de Ayuda',
      note: 'Atención y resolución de incidencias técnicas para usuarios finales.'
    },
    {
      name: 'Windows Server',
      level: 82,
      domain: 'Administración de Sistemas',
      note: 'Gestión operativa de servicios, cuentas y continuidad de plataforma.'
    },
    {
      name: 'Active Directory',
      level: 78,
      domain: 'Infraestructura',
      note: 'Soporte en administración de usuarios, grupos y estructura organizativa.'
    },
    {
      name: 'Microsoft 365',
      level: 88,
      domain: 'Productividad Empresarial',
      note: 'Administración de Microsoft Admin 365 y soporte sobre herramientas Office.'
    },
    {
      name: 'Networking',
      level: 89,
      domain: 'Redes',
      note: 'Rastreo de tomas de datos, configuración básica y soporte de conectividad.'
    },
    {
      name: 'Cableado Estructurado',
      level: 84,
      domain: 'Soporte de Campo',
      note: 'Desarrollo de RJ45, jacks y conectores de fibra óptica.'
    },
    {
      name: 'Cybersecurity',
      level: 89,
      domain: 'Seguridad Defensiva',
      note: 'Auxiliar en ciberseguridad, monitoreo y respuesta inicial ante incidentes.'
    },
    {
      name: 'CCTV y Monitoreo',
      level: 80,
      domain: 'Seguridad Física/TI',
      note: 'Seguimiento de cámaras IP, CCTV monitoring y soporte de instalación.'
    },
    {
      name: 'Mantenimiento Preventivo',
      level: 86,
      domain: 'Hardware y Operaciones',
      note: 'Revisión técnica preventiva para equipos informáticos e impresoras.'
    },
    {
      name: 'Inglés B1',
      level: 75,
      domain: 'Comunicación',
      note: 'Comprensión y comunicación técnica intermedia en entornos de trabajo.'
    }
  ];
}


