import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { environment } from '../../environments/environment';

export interface UsuarioAdmin {
  id: number;
  nombre: string;
  correo: string;
  rol: string;
  activo: boolean;
}

export interface CrearUsuario {
  nombre: string;
  correo: string;
  password: string;
  rol: string;
}

export interface ActualizarUsuario {
  nombre: string;
  correo: string;
  rol: string;
  activo: boolean;
  password: string | null;
}

@Injectable({ providedIn: 'root' })
export class UsuariosApi {
  private http = inject(HttpClient);
  private urlUsuarios = `${environment.apiUrl}/usuarios`;
  private urlRegistro = `${environment.apiUrl}/auth/registro`;

  listar() {
    return this.http
      .get<UsuarioAdmin[]>(this.urlUsuarios)
      .pipe(catchError((err) => this.manejarError(err)));
  }

  crear(usuario: CrearUsuario) {
    return this.http
      .post<void>(this.urlRegistro, usuario)
      .pipe(catchError((err) => this.manejarError(err)));
  }

  actualizar(id: number, usuario: ActualizarUsuario) {
    return this.http
      .put<void>(`${this.urlUsuarios}/${id}`, usuario)
      .pipe(catchError((err) => this.manejarError(err)));
  }

  cambiarEstado(id: number, activo: boolean) {
    return this.http
      .patch<void>(`${this.urlUsuarios}/${id}/estado`, { activo })
      .pipe(catchError((err) => this.manejarError(err)));
  }

  private manejarError(err: HttpErrorResponse) {
    let mensaje = 'Ocurrió un error inesperado al comunicarse con el servidor.';

    if (err.status === 0) {
      mensaje = 'No se pudo conectar con el servidor. Verifica que la API esté encendida.';
    } else if (err.status === 400) {
      mensaje =
        err.error?.message ||
        (typeof err.error === 'string' ? err.error : '') ||
        'Los datos enviados no son válidos.';
    } else if (err.status === 401) {
      mensaje = 'No has iniciado sesión o tu sesión ha expirado (401).';
    } else if (err.status === 403) {
      mensaje = 'No tienes permisos de Administrador para realizar esta acción (403).';
    } else if (err.status === 404) {
      mensaje = 'El usuario solicitado no existe (404).';
    } else if (err.status >= 500) {
      mensaje = 'Error interno del servidor al procesar la solicitud (500).';
    }

    return throwError(() => new Error(mensaje));
  }
}
