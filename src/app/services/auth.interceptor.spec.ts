import { HttpClient, HttpErrorResponse, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { authInterceptor } from './auth.interceptor';
import { AuthApi } from './auth-api';

describe('authInterceptor', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('clears the session and redirects to login on a 401 response', () => {
    localStorage.setItem('token', 'token-de-prueba');
    localStorage.setItem('expira', new Date(Date.now() + 60_000).toISOString());
    localStorage.setItem(
      'usuario',
      JSON.stringify({ id: 1, nombre: 'Prueba', correo: 'prueba@example.com', rol: 'Administrador' })
    );

    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
        provideRouter([]),
      ],
    });

    const http = TestBed.inject(HttpClient);
    const httpTesting = TestBed.inject(HttpTestingController);
    const auth = TestBed.inject(AuthApi);
    const router = TestBed.inject(Router);
    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    let responseError: unknown;

    http.get('/private').subscribe({
      error: (error: unknown) => {
        responseError = error;
      },
    });

    const request = httpTesting.expectOne('/private');
    expect(request.request.headers.get('Authorization')).toBe('Bearer token-de-prueba');
    request.flush({}, { status: 401, statusText: 'Unauthorized' });

    expect(responseError).toBeInstanceOf(HttpErrorResponse);
    expect(auth.usuarioActual()).toBeNull();
    expect(localStorage.getItem('token')).toBeNull();
    expect(localStorage.getItem('expira')).toBeNull();
    expect(localStorage.getItem('usuario')).toBeNull();
    expect(navigate).toHaveBeenCalledWith(['/login']);
    httpTesting.verify();
  });
});
