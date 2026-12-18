import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { AuthService } from '../auth/auth.service';
import { ROLE_LABELS } from '../auth/current-user';
import { OfficeContext } from '../office/office-context';

/** Mise en page des écrans métier : barre du haut, menu latéral, contenu. */
@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './shell.html',
  styleUrl: './shell.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Shell {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  protected readonly officeContext = inject(OfficeContext);

  protected readonly user = this.auth.user;
  protected readonly roleLabels = computed(() =>
    (this.user()?.roles ?? []).map((role) => ROLE_LABELS[role]).join(', '),
  );
  protected readonly canAdminister = computed(
    () => this.user() !== null && this.auth.hasAnyRole(['MANAGER', 'ADMIN']),
  );
  protected readonly canSwitchOffice = computed(() => this.officeContext.offices().length > 1);

  protected async switchOffice(): Promise<void> {
    this.officeContext.clear();
    await this.router.navigateByUrl('/bureau');
  }

  protected async signOut(): Promise<void> {
    this.officeContext.clear();
    this.auth.signOut();
    await this.router.navigateByUrl('/connexion');
  }
}
