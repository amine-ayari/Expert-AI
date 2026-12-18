import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AuthService } from '../../../core/auth/auth.service';
import { LoginPage } from './login-page';

describe('LoginPage', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  it('refuse un nom vide', async () => {
    const fixture = TestBed.createComponent(LoginPage);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;

    element.querySelector('button')!.click();
    await fixture.whenStable();

    expect(element.textContent).toContain('Le nom est obligatoire.');
    expect(TestBed.inject(AuthService).isAuthenticated()).toBe(false);
  });

  it('connecte avec le nom et le rôle choisis', async () => {
    const fixture = TestBed.createComponent(LoginPage);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;

    const name = element.querySelector<HTMLInputElement>('#displayName')!;
    name.value = 'Amine Ayari';
    name.dispatchEvent(new Event('input'));
    const role = element.querySelector<HTMLSelectElement>('#role')!;
    role.value = 'MANAGER';
    role.dispatchEvent(new Event('change'));
    element.querySelector('button')!.click();
    await fixture.whenStable();

    const user = TestBed.inject(AuthService).user();
    expect(user?.displayName).toBe('Amine Ayari');
    expect(user?.username).toBe('amine.ayari');
    expect(user?.roles).toEqual(['MANAGER']);
  });
});
