import { computed, Injectable, signal } from '@angular/core';

import { CurrentUser, Role } from './current-user';

/**
 * État de connexion de l'utilisateur.
 *
 * Version provisoire : la vraie connexion Keycloak (OpenID Connect + PKCE)
 * remplacera `signIn` quand le realm existera (ticket P1-05).
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly currentUser = signal<CurrentUser | null>(null);

  readonly user = this.currentUser.asReadonly();
  readonly isAuthenticated = computed(() => this.currentUser() !== null);

  signIn(user: CurrentUser): void {
    this.currentUser.set(user);
  }

  signOut(): void {
    this.currentUser.set(null);
  }

  hasAnyRole(roles: readonly Role[]): boolean {
    const granted = this.currentUser()?.roles ?? [];
    return roles.some((role) => granted.includes(role));
  }
}
