import { TestBed } from '@angular/core/testing';
import { AuthApi } from './auth-api';

describe('AuthApi', () => {
  let service: AuthApi;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthApi);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('considers the session active only before its expiration', () => {
    localStorage.setItem('token', 'token-de-prueba');
    localStorage.setItem('expira', new Date(Date.now() + 60_000).toISOString());
    expect(service.estaLogueado()).toBe(true);

    localStorage.setItem('expira', new Date(Date.now() - 60_000).toISOString());
    expect(service.estaLogueado()).toBe(false);
    expect(localStorage.getItem('token')).toBeNull();
  });

  it('rejects sessions without a valid expiration date', () => {
    localStorage.setItem('token', 'token-de-prueba');
    localStorage.setItem('expira', 'fecha-invalida');

    expect(service.estaLogueado()).toBe(false);
    expect(localStorage.getItem('expira')).toBeNull();
  });
});
