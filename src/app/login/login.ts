import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthApi } from '../services/auth-api';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private auth = inject(AuthApi);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  correo = 'erick.caiza@itq.edu.ec';
  password = '';
  cargando = signal(false);
  error = signal('');
  mostrarPassword = signal(false);

  get returnUrl(): string | null {
    return this.route.snapshot.queryParamMap.get('returnUrl');
  }

  entrar() {
    this.cargando.set(true);
    this.error.set('');

    this.auth.login(this.correo, this.password).subscribe({
      next: () => {
        this.cargando.set(false);
        const destino = this.returnUrl || this.auth.inicio();
        this.router.navigateByUrl(destino);
      },
      error: () => {
        this.cargando.set(false);
        this.error.set('Correo o contraseña incorrectos.');
      },
    });
  }
}
