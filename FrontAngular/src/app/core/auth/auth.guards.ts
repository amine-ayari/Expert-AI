import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { OfficeContext } from '../office/office-context';
import { AuthService } from './auth.service';
import { Role } from './current-user';

/** Laisse passer un utilisateur connecté, sinon renvoie vers la connexion. */
export const authGuard: CanActivateFn = () =>
  inject(AuthService).isAuthenticated() || inject(Router).createUrlTree(['/connexion']);

/** Page de connexion : un utilisateur déjà connecté va directement à l'accueil. */
export const guestGuard: CanActivateFn = () =>
  !inject(AuthService).isAuthenticated() || inject(Router).createUrlTree(['/']);

/** Toutes les pages métier travaillent dans un bureau : il faut l'avoir choisi. */
export const officeGuard: CanActivateFn = () =>
  inject(OfficeContext).current() !== null || inject(Router).createUrlTree(['/bureau']);

/** Réserve une page aux rôles indiqués. */
export function roleGuard(...roles: Role[]): CanActivateFn {
  return () =>
    inject(AuthService).hasAnyRole(roles) || inject(Router).createUrlTree(['/acces-refuse']);
}
