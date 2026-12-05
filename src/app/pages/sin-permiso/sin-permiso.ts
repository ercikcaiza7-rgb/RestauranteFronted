import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthApi } from '../../services/auth-api';

@Component({
  selector: 'app-sin-permiso',
  imports: [RouterLink],
  template: `
    <h1>No tienes permiso</h1>
    <p>Tu rol ({{ auth.rol() }}) no puede abrir esa pantalla.</p>
    <a [routerLink]="auth.inicio()">Ir a mi inicio</a>
  `,
})
export class SinPermiso {
  auth = inject(AuthApi);
}
