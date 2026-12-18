import { TestBed } from '@angular/core/testing';

import { AuthService } from '../auth/auth.service';
import { OfficeContext } from './office-context';

describe('OfficeContext', () => {
  let auth: AuthService;
  let context: OfficeContext;

  beforeEach(() => {
    auth = TestBed.inject(AuthService);
    context = TestBed.inject(OfficeContext);
  });

  it("n'a aucun bureau quand personne n'est connecté", () => {
    expect(context.current()).toBeNull();
  });

  it('refuse un bureau auquel l’utilisateur n’a pas accès', () => {
    auth.signIn({
      username: 'a',
      displayName: 'A',
      roles: ['EXPERT'],
      offices: [
        { id: 'tunis', name: 'Tunis' },
        { id: 'sfax', name: 'Sfax' },
      ],
    });
    expect(() => context.select('sousse')).toThrow();
    expect(context.current()).toBeNull();
  });

  it('oublie le bureau à la déconnexion', () => {
    auth.signIn({
      username: 'a',
      displayName: 'A',
      roles: ['EXPERT'],
      offices: [{ id: 'tunis', name: 'Tunis' }],
    });
    expect(context.current()?.id).toBe('tunis');
    auth.signOut();
    expect(context.current()).toBeNull();
  });
});
