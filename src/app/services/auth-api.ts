import { Injectable, PLATFORM_ID, inject, signal, computed } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
import { LoginRespuesta } from '../models/auth';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthApi {
  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);
  private urlAuth = `${environment.apiUrl}/auth`;

  usuarioActual = signal<LoginRespuesta['usuario'] | null>(this.leerUsuario());

  // --- NUEVO: Paso 1 de la diapositiva (adaptado a usuarioActual) ---
  rol = computed(() => this.usuarioActual()?.rol ?? '');

  // ¿tiene alguno de estos roles?
  tieneRol(...roles: string[]) {
    return this.estaLogueado() && roles.includes(this.rol());
  }

  // la pantalla de inicio de cada rol (adaptado a tus rutas actuales)
  inicio() {
    switch (this.rol()) {
      case 'Mesero': return '/mesero';
      case 'Cocina': return '/cocina';
      case 'Cliente': return '/carta';
      default: return '/reporte'; // O '/panel' si creaste el componente Panel
    }
  }

  registrarCliente(nombre: string, correo: string, password: string) {
    return this.http
      .post<LoginRespuesta>(`${this.urlAuth}/registro-cliente`, {
        nombre,
        correo,
        password
      })
      .pipe(
        tap((res) => {
          if (this.esNavegador) {
            localStorage.setItem('token', res.token);
            localStorage.setItem('expira', res.expira);
            localStorage.setItem('usuario', JSON.stringify(res.usuario));
          }
          this.usuarioActual.set(res.usuario);
        })
      );
  }
  // ------------------------------------------------------------------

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
            localStorage.setItem('expira', res.expira);
            localStorage.setItem('usuario', JSON.stringify(res.usuario));
          }
          this.usuarioActual.set(res.usuario);
        })
      );
  }

  cerrarSesion() {
    if (this.esNavegador) {
      localStorage.removeItem('token');
      localStorage.removeItem('expira');
      localStorage.removeItem('usuario');
    }
    this.usuarioActual.set(null);
  }

  // Alias para cumplir con los nombres exactos de la guía sin romper el código actual
  salir() {
    this.cerrarSesion();
  }

  get token(): string | null {
    return this.obtenerToken();
  }

  estaLogueado(): boolean {
    return this.tieneSesionVigente();
  }

  obtenerToken(): string | null {
    return this.estaLogueado() ? localStorage.getItem('token') : null;
  }

  obtenerRol(): string | null {
    return this.usuarioActual()?.rol ?? null;
  }

  private leerUsuario(): LoginRespuesta['usuario'] | null {
    if (!isPlatformBrowser(this.platformId)) return null;
    if (!this.tieneSesionVigente()) {
      localStorage.removeItem('token');
      localStorage.removeItem('expira');
      localStorage.removeItem('usuario');
      return null;
    }

    const raw = localStorage.getItem('usuario');
    return raw ? JSON.parse(raw) : null;
  }

  private tieneSesionVigente(): boolean {
    if (!this.esNavegador) return false;

    const token = localStorage.getItem('token');
    const expira = localStorage.getItem('expira');
    const fechaExpiracion = expira ? Date.parse(expira) : Number.NaN;

    return !!token && Number.isFinite(fechaExpiracion) && fechaExpiracion > Date.now();
  }
}
