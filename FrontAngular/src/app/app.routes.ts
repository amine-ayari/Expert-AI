import { Routes } from '@angular/router';

import { authGuard, guestGuard, officeGuard, roleGuard } from './core/auth/auth.guards';

export const routes: Routes = [
  {
    path: 'connexion',
    title: 'Connexion — AI AutoExpert',
    canActivate: [guestGuard],
    loadComponent: () => import('./features/auth/presentation/login-page').then((m) => m.LoginPage),
  },
  {
    path: 'bureau',
    title: 'Choix du bureau — AI AutoExpert',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/offices/presentation/office-select-page').then((m) => m.OfficeSelectPage),
  },
  {
    path: '',
    canActivate: [authGuard, officeGuard],
    loadComponent: () => import('./core/layout/shell').then((m) => m.Shell),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dossiers' },
      {
        path: 'dossiers',
        title: 'Dossiers — AI AutoExpert',
        loadComponent: () =>
          import('./features/claims/presentation/claims-page').then((m) => m.ClaimsPage),
      },
      {
        path: 'administration',
        title: 'Administration — AI AutoExpert',
        canActivate: [roleGuard('MANAGER', 'ADMIN')],
        loadComponent: () =>
          import('./features/administration/presentation/administration-page').then(
            (m) => m.AdministrationPage,
          ),
      },
      {
        path: 'acces-refuse',
        title: 'Accès refusé — AI AutoExpert',
        loadComponent: () =>
          import('./features/errors/presentation/forbidden-page').then((m) => m.ForbiddenPage),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
