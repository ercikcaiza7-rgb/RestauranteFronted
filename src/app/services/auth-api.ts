import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

export interface LoginRespuesta {
  token: string;
  expira: string;
  usuario: {
    id: number;
    nombre: string;
    correo: string;
    rol: string;
  };
}

@Injectable({ providedIn: 'root' })
export class AuthApi {
  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);
  private urlAuth = 'http://localhost:5218/auth';

  usuarioActual = signal<LoginRespuesta['usuario'] | null>(this.leerUsuario());

  private get esNavegador(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  login(correo: string, password: string) {
    return this.http
      .post<LoginRespuesta>(`${this.urlAuth}/login`, { correo, password })
      .pipe(
        tap((res) => {
          if (this.esNavegador) {
            localStorage.setItem('token', res.token);
            localStorage.setItem('usuario', JSON.stringify(res.usuario));
          }
          this.usuarioActual.set(res.usuario);
        })
      );
  }

  cerrarSesion() {
    if (this.esNavegador) {
      localStorage.removeItem('token');
      localStorage.removeItem('usuario');
    }
    this.usuarioActual.set(null);
  }

  obtenerToken(): string | null {
    return this.esNavegador ? localStorage.getItem('token') : null;
  }

  obtenerRol(): string | null {
    return this.usuarioActual()?.rol ?? null;
  }

  private leerUsuario(): LoginRespuesta['usuario'] | null {
    if (!isPlatformBrowser(this.platformId)) return null;
    const raw = localStorage.getItem('usuario');
    return raw ? JSON.parse(raw) : null;
  }
}
