import { Routes } from '@angular/router';

import { HomeComponent } from './components/home/home';

export const routes: Routes = [
  {
    path: '',
    // Sin carga diferida: es la única página y su texto es el LCP.
    component: HomeComponent
  },
  {
    path: '**',
    redirectTo: ''
  }
];
