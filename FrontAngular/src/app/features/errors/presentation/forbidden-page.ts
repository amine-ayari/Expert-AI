import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-forbidden-page',
  imports: [RouterLink],
  template: `
    <h1>Accès refusé</h1>
    <p>Votre rôle ne permet pas d'ouvrir cette page.</p>
    <a routerLink="/dossiers">Retour aux dossiers</a>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ForbiddenPage {}
