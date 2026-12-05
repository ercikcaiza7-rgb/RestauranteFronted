import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthApi } from './services/auth-api';

@Component({
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('RestauranteItq');
  protected readonly auth = inject(AuthApi);
  private readonly router = inject(Router);

  salir() {
    this.auth.cerrarSesion();
    this.router.navigate(['/login']);
  }
}
