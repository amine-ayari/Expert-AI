import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Réglages du bureau (utilisateurs, honoraires...), réservés aux responsables. */
@Component({
  selector: 'app-administration-page',
  template: `
    <h1>Administration du bureau</h1>
    <p class="hint">Les réglages du bureau arriveront ici.</p>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdministrationPage {}
