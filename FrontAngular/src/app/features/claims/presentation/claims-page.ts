import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Liste des dossiers du bureau ; remplie avec le ticket P1-14. */
@Component({
  selector: 'app-claims-page',
  template: `
    <h1>Dossiers</h1>
    <p class="hint">Aucun dossier pour le moment.</p>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClaimsPage {}
