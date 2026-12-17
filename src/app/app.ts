import { Component, HostListener, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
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
  adminMenuAbierto = signal(false);

  private readonly navegacionSubscription = this.router.events
    .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
    .subscribe(() => this.cerrarMenus());

  toggleMenu() {
    this.menuAbierto.update((abierto) => !abierto);
  }

  cerrarMenus() {
    this.adminMenuAbierto.set(false);
    this.menuAbierto.set(false);
  }

  cerrarAdminMenu() {
    this.adminMenuAbierto.set(false);
  }

  onAdminMenuToggle(event: Event) {
    const details = event.target as HTMLDetailsElement;
    this.adminMenuAbierto.set(details.open);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement | null;
    if (target && !target.closest('.admin-dropdown')) {
      this.cerrarAdminMenu();
    }
  }

  salir() {
    this.menuAbierto.set(false);
    this.auth.cerrarSesion();
    this.router.navigate(['/login']);
  }
}
