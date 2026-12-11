import { Component, OnInit, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { Carrito } from '../services/carrito';
import { AuthApi } from '../services/auth-api';
import { environment } from '../../environments/environment';

interface MesaItem {
  id: number;
  numero: number;
  capacidad: number;
}

@Component({
  selector: 'app-pedido',
  standalone: true,
  imports: [CurrencyPipe, DatePipe, RouterLink, FormsModule],
  templateUrl: './pedido.html',
  styleUrl: './pedido.css',
})
export class Pedido implements OnInit {
  carrito = inject(Carrito);
  auth = inject(AuthApi);
  private http = inject(HttpClient);

  private apiUrl = environment.apiUrl;

  mesas = signal<MesaItem[]>([]);
  mesaId = signal<number>(0);
  modalidad = signal<'mesa' | 'domicilio'>('mesa');
  direccion = signal('');
  telefono = signal('');
  referencia = signal('');
  enviando = signal(false);
  error = signal('');
  pedidoConfirmadoId = signal<number | null>(null);

  ngOnInit() {
    this.http.get<MesaItem[]>(`${this.apiUrl}/mesas`).subscribe({
      next: (lista) => {
        this.mesas.set(lista);
        const mesaSeleccionada = this.carrito.mesaSeleccionada();
        const mesaAsignada = lista.find((mesa) => mesa.numero === mesaSeleccionada);
        this.mesaId.set(mesaAsignada?.id ?? lista[0]?.id ?? 0);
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

    if (this.modalidad() === 'domicilio') {
      if (!this.direccion().trim() || !this.telefono().trim()) {
        this.error.set('La dirección y el teléfono son obligatorios.');
        return;
      }
    } else if (this.mesaId() <= 0) {
      this.error.set('Por favor selecciona una mesa.');
      return;
    }

    this.enviando.set(true);
    this.error.set('');

    const mesaParaPedido =
      this.modalidad() === 'domicilio'
        ? this.mesas()[0]?.id || 1
        : Number(this.mesaId());

    const detalleEntrega =
      this.modalidad() === 'domicilio'
        ? `Dirección: ${this.direccion().trim()} | Teléfono: ${this.telefono().trim()}${this.referencia().trim() ? ` | Referencia: ${this.referencia().trim()}` : ''}`
        : `Mesa #${this.mesas().find((mesa) => mesa.id === this.mesaId())?.numero ?? this.mesaId()}`;

    const payload = {
      mesaId: mesaParaPedido,
      items: this.carrito.items().map((i) => ({
        platoId: i.plato.id,
        cantidad: i.cantidad,
      })),
    };

    this.http.post<{ id: number }>(`${this.apiUrl}/pedidos`, payload).subscribe({
      next: (res) => {
        this.enviando.set(false);
        this.pedidoConfirmadoId.set(res.id);
        this.carrito.guardarEnHistorial({
          id: res.id,
          modalidad: this.modalidad(),
          detalleEntrega,
        });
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
