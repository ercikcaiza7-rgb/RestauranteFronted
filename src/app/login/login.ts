import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthApi } from '../services/auth-api';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <div style="max-width: 380px; margin: 2rem auto; padding: 1.5rem; border: 1px solid #ddd; border-radius: 10px;">
      <h2>Iniciar sesión</h2>
      <form (ngSubmit)="entrar()">
        <div style="margin-bottom: 1rem;">
          <label>Correo:</label><br />
          <input type="email" [(ngModel)]="correo" name="correo" required style="width: 100%; padding: 8px;" />
        </div>
        <div style="margin-bottom: 1rem;">
          <label>Contraseña:</label><br />
          <input type="password" [(ngModel)]="password" name="password" required style="width: 100%; padding: 8px;" />
        </div>
        @if (error()) {
          <p style="color: #c0392b;">{{ error() }}</p>
        }
        <button type="submit" [disabled]="cargando()" style="padding: 8px 16px; cursor: pointer;">
          {{ cargando() ? 'Ingresando...' : 'Entrar' }}
        </button>
        <a routerLink="/" style="margin-left: 1rem;">Volver</a>
      </form>
    </div>
  `,
})
export class Login {
  private auth = inject(AuthApi);
  private router = inject(Router);

  correo = 'erick.caiza@itq.edu.ec';
  password = '';
  cargando = signal(false);
  error = signal('');

  entrar() {
    this.cargando.set(true);
    this.error.set('');

    this.auth.login(this.correo, this.password).subscribe({
      next: (res) => {
        this.cargando.set(false);
        if (res.usuario.rol === 'Administrador') {
          this.router.navigate(['/reporte']);
        } else {
          this.router.navigate(['/']);
        }
      },
      error: () => {
        this.cargando.set(false);
        this.error.set('Correo o contraseña incorrectos.');
      },
    });
  }
}
