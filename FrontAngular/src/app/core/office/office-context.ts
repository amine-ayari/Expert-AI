import { computed, inject, Injectable, signal } from '@angular/core';

import { AuthService } from '../auth/auth.service';
import { Office } from '../auth/current-user';

/**
 * Bureau dans lequel l'utilisateur travaille.
 * Chaque bureau a sa propre base de données : toutes les requêtes métier
 * se font dans le bureau choisi ici.
 */
@Injectable({ providedIn: 'root' })
export class OfficeContext {
  private readonly auth = inject(AuthService);
  private readonly selectedId = signal<string | null>(null);

  readonly offices = computed<readonly Office[]>(() => this.auth.user()?.offices ?? []);

  /** Bureau choisi ; choisi d'office quand l'utilisateur n'en a qu'un. */
  readonly current = computed<Office | null>(() => {
    const offices = this.offices();
    const selected = offices.find((office) => office.id === this.selectedId());
    if (selected) {
      return selected;
    }
    return offices.length === 1 ? offices[0] : null;
  });

  select(officeId: string): void {
    if (!this.offices().some((office) => office.id === officeId)) {
      throw new Error(`Bureau inaccessible : ${officeId}`);
    }
    this.selectedId.set(officeId);
  }

  clear(): void {
    this.selectedId.set(null);
  }
}
