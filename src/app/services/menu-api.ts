import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { Plato } from '../models/plato';
import { Categoria } from '../models/categoria';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class MenuApi {
  private http = inject(HttpClient);
  private urlPlatos = `${environment.apiUrl}/platos`;
  private urlCategorias = `${environment.apiUrl}/categorias`;

  // --- Categorías ---
  categorias() {
    return this.http.get<Categoria[]>(this.urlCategorias).pipe(
      catchError((err) => this.manejarError(err))
    );
  }

  crearCategoria(categoria: Omit<Categoria, 'id'>) {
    return this.http.post<Categoria>(this.urlCategorias, categoria).pipe(
      catchError((err) => this.manejarError(err))
    );
  }

  actualizarCategoria(id: number, categoria: Omit<Categoria, 'id'>) {
    return this.http.put<Categoria>(`${this.urlCategorias}/${id}`, categoria).pipe(
      catchError((err) => this.manejarError(err))
    );
  }

  eliminarCategoria(id: number) {
    return this.http.delete<void>(`${this.urlCategorias}/${id}`).pipe(
      catchError((err) => this.manejarError(err))
    );
  }

  // --- Platos (CRUD) ---
  listar() {
    return this.http.get<Plato[]>(this.urlPlatos).pipe(
      catchError((err) => this.manejarError(err))
    );
  }

  obtener(id: number) {
    return this.http.get<Plato>(`${this.urlPlatos}/${id}`).pipe(
      catchError((err) => this.manejarError(err))
    );
  }

  // SoloAdmin: el interceptor pone el token
  crear(p: Omit<Plato, 'id' | 'categoria'>) {
    return this.http.post<Plato>(this.urlPlatos, p).pipe(
      catchError((err) => this.manejarError(err))
    );
  }

  actualizar(id: number, p: Omit<Plato, 'id' | 'categoria'>) {
    return this.http.put<Plato>(`${this.urlPlatos}/${id}`, p).pipe(
      catchError((err) => this.manejarError(err))
    );
  }

  eliminar(id: number) {
    return this.http.delete<void>(`${this.urlPlatos}/${id}`).pipe(
      catchError((err) => this.manejarError(err))
    );
  }

  // --- Manejo centralizado de errores ---
  private manejarError(err: HttpErrorResponse) {
    let mensaje = 'Ocurrió un error inesperado al comunicarse con el servidor.';

    if (err.status === 0) {
      mensaje = 'No se pudo conectar con el servidor. Verifica que la API esté encendida.';
    } else if (err.status === 400) {
      mensaje = err.error?.message || err.error || 'Los datos enviados no son válidos.';
    } else if (err.status === 401) {
      mensaje = 'No has iniciado sesión o tu sesión ha expirado (401).';
    } else if (err.status === 403) {
      mensaje = 'No tienes permisos de Administrador para realizar esta acción (403).';
    } else if (err.status === 404) {
      mensaje = 'El plato o recurso solicitado no existe (404).';
    } else if (err.status >= 500) {
      mensaje = 'Error interno del servidor al procesar la solicitud (500).';
    }

    return throwError(() => new Error(mensaje));
  }
}
