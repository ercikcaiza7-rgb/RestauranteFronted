import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthApi } from '../services/auth-api';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {
  private auth = inject(AuthApi);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  nombre = '';
  correo = '';
  password = '';
  cargando = signal(false);
  error = signal('');
  mostrarPassword = signal(false);

  get returnUrl(): string | null {
    return this.route.snapshot.queryParamMap.get('returnUrl');
  }

  registrar() {
    this.cargando.set(true);
    this.error.set('');

    this.auth.registrarCliente(this.nombre, this.correo, this.password).subscribe({
      next: () => {
        this.cargando.set(false);
        const destino = this.returnUrl || this.auth.inicio();
        this.router.navigateByUrl(destino);
      },
      error: (err) => {
        this.cargando.set(false);
        const msg =
          err?.error?.mensaje ||
          err?.error?.detail ||
          'No se pudo completar el registro.';
        this.error.set(msg);
      },
    });
  }
}
