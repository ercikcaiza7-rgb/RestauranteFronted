import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Pedido } from '../models/pedido';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class Pedidos {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/pedidos`;

  // Política "Personal": el interceptor pone el token
  activos() {
    return this.http.get<Pedido[]>(this.url + '/activos');
  }

  // La API decide el siguiente estado y si te toca a ti
  avanzar(id: number) {
    return this.http.patch<Pedido>(`${this.url}/${id}/avanzar`, {});
  }
}

// Convierte el error de la API en un texto para la pantalla
export function mensajeDeError(e: HttpErrorResponse) {
  if (e.status === 0) return 'No hay conexión con la API.';
  if (e.status === 403) return 'Tu rol no puede hacer esto.';
  if (typeof e.error === 'string' && e.error) return e.error;
  return e.error?.mensaje ?? e.error?.error ?? e.error?.detail
      ?? 'No se pudo completar la acción.';
}
