import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthApi } from '../../services/auth-api';

@Component({
  selector: 'app-sin-permiso',
  imports: [RouterLink],
  template: `
    <section class="sin-permiso">
      <h1>403 · Sin permiso</h1>
      <p>
        Hola, {{ auth.usuarioActual()?.nombre }}.
        Tu rol es <b>{{ auth.usuarioActual()?.rol }}</b>.
      </p>
      <p>Esta página es solo para el Administrador.</p>
      <a routerLink="/">Volver al inicio</a>
    </section>
  `,
  styles: `
    .sin-permiso {
      max-width: 520px;
      margin: 80px auto;
      text-align: center;
      font-family: 'Segoe UI', Arial;
    }
    h1 {
      color: #c0392b;
    }
    a {
      color: #3498db;
      font-weight: 600;
    }
  `,
})
export class SinPermiso {
  auth = inject(AuthApi);
}

