import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { routes } from './app.routes';
import { AuthService } from './core/auth/auth.service';
import { CurrentUser, Role } from './core/auth/current-user';
import { OfficeContext } from './core/office/office-context';

const TUNIS = { id: 'tunis', name: 'Bureau Tunis' };
const SFAX = { id: 'sfax', name: 'Bureau Sfax' };

function user(roles: Role[], offices = [TUNIS]): CurrentUser {
  return { username: 'amine', displayName: 'Amine', roles, offices };
}

describe('Navigation', () => {
  let harness: RouterTestingHarness;
  let auth: AuthService;

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    auth = TestBed.inject(AuthService);
    harness = await RouterTestingHarness.create();
  });

  const url = () => TestBed.inject(Router).url;

  it("renvoie vers la connexion quand l'utilisateur n'est pas connecté", async () => {
    await harness.navigateByUrl('/dossiers');
    expect(url()).toBe('/connexion');
    expect(harness.routeNativeElement?.textContent).toContain('Se connecter');
  });

  it("ouvre les dossiers directement quand l'utilisateur n'a qu'un bureau", async () => {
    auth.signIn(user(['EXPERT']));
    await harness.navigateByUrl('/');
    expect(url()).toBe('/dossiers');
    expect(harness.routeNativeElement?.textContent).toContain('Bureau Tunis');
  });

  it('demande de choisir le bureau quand il y en a plusieurs', async () => {
    auth.signIn(user(['EXPERT'], [TUNIS, SFAX]));
    await harness.navigateByUrl('/dossiers');
    expect(url()).toBe('/bureau');

    TestBed.inject(OfficeContext).select('sfax');
    await harness.navigateByUrl('/dossiers');
    expect(url()).toBe('/dossiers');
    expect(harness.routeNativeElement?.textContent).toContain('Bureau Sfax');
  });

  it("refuse l'administration à un expert", async () => {
    auth.signIn(user(['EXPERT']));
    await harness.navigateByUrl('/administration');
    expect(url()).toBe('/acces-refuse');
  });

  it("ouvre l'administration à un responsable", async () => {
    auth.signIn(user(['MANAGER']));
    await harness.navigateByUrl('/administration');
    expect(url()).toBe('/administration');
  });

  it('envoie un utilisateur connecté de la page de connexion vers ses dossiers', async () => {
    auth.signIn(user(['SECRETARY']));
    await harness.navigateByUrl('/connexion');
    expect(url()).toBe('/dossiers');
  });
});
