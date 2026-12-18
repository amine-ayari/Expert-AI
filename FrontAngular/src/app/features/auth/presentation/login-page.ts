import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService } from '../../../core/auth/auth.service';
import { Office, Role, ROLE_LABELS } from '../../../core/auth/current-user';

/** Bureaux fictifs, le temps que la liste vienne du backend (P1-03). */
const DEMO_OFFICES: readonly Office[] = [
  { id: 'demo-tunis', name: 'Bureau de démonstration — Tunis' },
  { id: 'demo-sfax', name: 'Bureau de démonstration — Sfax' },
];

/**
 * Connexion provisoire : on choisit son nom et son rôle.
 * Sera remplacée par la redirection vers Keycloak (P1-05).
 */
@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule],
  templateUrl: './login-page.html',
  styleUrl: './login-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPage {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly roles = Object.entries(ROLE_LABELS) as [Role, string][];

  protected readonly form = inject(NonNullableFormBuilder).group({
    displayName: ['', [Validators.required, Validators.maxLength(80)]],
    role: ['EXPERT' as Role, Validators.required],
  });

  protected async signIn(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { displayName, role } = this.form.getRawValue();
    this.auth.signIn({
      username: displayName.trim().toLowerCase().replace(/\s+/g, '.'),
      displayName: displayName.trim(),
      roles: [role],
      offices: DEMO_OFFICES,
    });
    await this.router.navigateByUrl('/');
  }
}
