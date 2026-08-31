import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login').then(m => m.Login)
  },
  {
    path: 'libros',
    loadComponent: () =>
      import('./pages/libros/libros').then(m => m.Libros)
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  }
];