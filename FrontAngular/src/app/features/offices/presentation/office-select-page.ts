import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { OfficeContext } from '../../../core/office/office-context';

/** Choix du bureau, pour les utilisateurs qui travaillent pour plusieurs bureaux. */
@Component({
  selector: 'app-office-select-page',
  template: `
    <main class="offices">
      <section class="card">
        <h1>Choisir un bureau</h1>
        @for (office of officeContext.offices(); track office.id) {
          <button type="button" class="secondary" (click)="choose(office.id)">
            {{ office.name }}
          </button>
        } @empty {
          <p>Aucun bureau ne vous est attribué. Contactez votre responsable.</p>
        }
      </section>
    </main>
  `,
  styles: `
    .offices {
      display: grid;
      place-items: center;
      min-height: 100vh;
    }
    .card {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      width: min(28rem, 90vw);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OfficeSelectPage {
  protected readonly officeContext = inject(OfficeContext);
  private readonly router = inject(Router);

  protected async choose(officeId: string): Promise<void> {
    this.officeContext.select(officeId);
    await this.router.navigateByUrl('/');
  }
}
