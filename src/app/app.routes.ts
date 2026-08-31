import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';


export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login').then(m => m.Login)
  },
  {
    path: 'libros',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/libros/libros').then(m => m.Libros)
  },
  {
    path: 'nuevo-libro',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/nuevo-libro/nuevo-libro').then(m => m.NuevoLibro)
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  }
];