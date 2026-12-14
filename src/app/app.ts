import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthApi } from './services/auth-api';
import { Carrito } from './services/carrito';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [RouterLink, RouterLinkActive, RouterOutlet, CurrencyPipe],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('RestauranteItq');
  protected readonly auth = inject(AuthApi);
  carrito = inject(Carrito);
  private readonly router = inject(Router);
  menuAbierto = signal(false);

  toggleMenu() {
    this.menuAbierto.update((abierto) => !abierto);
  }

  salir() {
    this.menuAbierto.set(false);
    this.auth.cerrarSesion();
    this.router.navigate(['/login']);
  }
}
