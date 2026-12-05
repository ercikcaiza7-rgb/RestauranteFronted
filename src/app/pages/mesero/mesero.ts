import { Component, DestroyRef, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, isPlatformBrowser } from '@angular/common';
import { AuthApi } from '../../services/auth-api';
import { Pedidos, mensajeDeError } from '../../services/pedidos';
import { Pedido } from '../../models/pedido';

@Component({
  selector: 'app-mesero',
  imports: [CurrencyPipe],
  templateUrl: './mesero.html',
  styleUrl: '../cocina/cocina.css', // reutiliza los estilos de Cocina
})
export class Mesero {
  private pedidos = inject(Pedidos);
  private platformId = inject(PLATFORM_ID);
  auth = inject(AuthApi);

  lista = signal<Pedido[]>([]);
  error = signal('');

  // El mesero confirma lo nuevo y entrega lo que está listo
  porConfirmar = computed(() => this.lista().filter((p) => p.estado === 'Pendiente'));
  listos = computed(() => this.lista().filter((p) => p.estado === 'Listo'));

  constructor() {
    this.cargar();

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
