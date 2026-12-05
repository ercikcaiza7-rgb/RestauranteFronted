import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthApi } from './services/auth-api';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink],
  template: `
    <h1>RestauranteITQ</h1>
    <p>Estudiantes bienvenidos</p>

    @if (auth.usuarioActual(); as u) {
      <p>Sesión activa: <strong>{{ u.nombre }}</strong> ({{ u.rol }})</p>
      <button type="button" (click)="auth.cerrarSesion()">Cerrar sesión</button>
    }

    <button type="button" routerLink="/carta">Ver carta</button>
    <button type="button" routerLink="/pedido">Ver pedido</button>
    <button type="button" routerLink="/categorias">Ver categorías</button>
    <button type="button" routerLink="/reporte">Reporte del día</button>
    <button type="button" routerLink="/login">Iniciar sesión</button>
  `,
})
export class Inicio {
  auth = inject(AuthApi);
}
