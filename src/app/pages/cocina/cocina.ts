import { Component, DestroyRef, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AuthApi } from '../../services/auth-api';
import { Pedidos, mensajeDeError } from '../../services/pedidos';
import { Pedido } from '../../models/pedido';

@Component({
  selector: 'app-cocina',
  templateUrl: './cocina.html',
  styleUrl: './cocina.css',
})
export class Cocina {
  private pedidos = inject(Pedidos);
  private platformId = inject(PLATFORM_ID);
  auth = inject(AuthApi);

  lista = signal<Pedido[]>([]);
  error = signal('');

  // La cocina solo mira dos estados
  porPreparar = computed(() => this.lista().filter((p) => p.estado === 'Confirmado'));
  enPreparacion = computed(() => this.lista().filter((p) => p.estado === 'EnPreparacion'));

  constructor() {
    this.cargar();

    // Solo ejecutamos el intervalo en el navegador (evita bloqueos con SSR)
    if (isPlatformBrowser(this.platformId)) {
      const id = setInterval(() => this.cargar(), 10000);
      inject(DestroyRef).onDestroy(() => clearInterval(id));
    }
  }

  cargar() {
    this.pedidos.activos().subscribe({
      next: (l) => {
        this.lista.set(l);
        this.error.set('');
      },
      error: (e) => this.error.set(mensajeDeError(e)),
    });
  }

  avanzar(p: Pedido) {
    this.pedidos.avanzar(p.id).subscribe({
      next: () => this.cargar(),
      error: (e) => this.error.set(mensajeDeError(e)),
    });
  }
}
