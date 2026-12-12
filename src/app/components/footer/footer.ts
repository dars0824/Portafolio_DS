import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FooterComponent {
  protected readonly year = new Date().getFullYear();
  protected readonly stack = [
    'Soporte al Usuario',
    'Microsoft 365',
    'Networking',
    'Windows Server',
    'Ciberseguridad'
  ];
}


