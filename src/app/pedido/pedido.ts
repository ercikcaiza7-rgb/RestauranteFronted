import { Component, OnInit, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { Carrito } from '../services/carrito';
import { AuthApi } from '../services/auth-api';

interface MesaItem {
  id: number;
  numero: number;
  capacidad: number;
}

@Component({
  selector: 'app-pedido',
  standalone: true,
  imports: [CurrencyPipe, RouterLink, FormsModule],
  templateUrl: './pedido.html',
  styleUrl: './pedido.css',
})
export class Pedido implements OnInit {
  carrito = inject(Carrito);
  auth = inject(AuthApi);
  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:5218';

  mesas = signal<MesaItem[]>([]);
  mesaId = signal<number>(0);
  enviando = signal(false);
  error = signal('');
  pedidoConfirmadoId = signal<number | null>(null);

  ngOnInit() {
    this.http.get<MesaItem[]>(`${this.apiUrl}/mesas`).subscribe({
      next: (lista) => {
        this.mesas.set(lista);
        if (lista.length > 0) {
          this.mesaId.set(lista[0].id);
        }
      },
      error: () => {
        this.error.set('No se pudieron cargar las mesas disponibles.');
      },
    });
  }

  confirmarPedido() {
    if (!this.auth.estaLogueado()) {
      this.error.set('Debes iniciar sesión o registrarte para enviar tu pedido.');
      return;
    }

    if (this.mesaId() <= 0) {
      this.error.set('Por favor selecciona una mesa.');
      return;
    }

    this.enviando.set(true);
    this.error.set('');

    const payload = {
      mesaId: Number(this.mesaId()),
      items: this.carrito.items().map((i) => ({
        platoId: i.plato.id,
        cantidad: i.cantidad,
      })),
    };

    this.http.post<{ id: number }>(`${this.apiUrl}/pedidos`, payload).subscribe({
      next: (res) => {
        this.enviando.set(false);
        this.pedidoConfirmadoId.set(res.id);
        this.carrito.vaciar();
      },
      error: (err) => {
        this.enviando.set(false);
        const msg =
          err?.error?.mensaje ||
          err?.error?.detail ||
          'No se pudo enviar el pedido.';
        this.error.set(msg);
      },
    });
  }
}
