import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { ItemCarrito } from '../models/carrito';
import { Plato } from '../models/plato';
import { AuthApi } from './auth-api';

export interface PedidoHistorial {
  id: number;
  fecha: string;
  modalidad: string;
  detalleEntrega: string;
  items: ItemCarrito[];
  total: number;
}

@Injectable({ providedIn: 'root' })
export class Carrito {
  private auth = inject(AuthApi);
  private correoActual = signal<string | null>(null);

  items = signal<ItemCarrito[]>([]);
  historial = signal<PedidoHistorial[]>([]);

  cantidad = computed(() => this.items().reduce((suma, i) => suma + i.cantidad, 0));
  total = computed(() => this.items().reduce((suma, i) => suma + i.plato.precio * i.cantidad, 0));

  constructor() {
    effect(() => {
      const usuario = this.auth.usuarioActual();

      if (!usuario) {
        this.correoActual.set(null);
        this.items.set([]);
        this.historial.set([]);
        return;
      }

      const correo = usuario.correo;
      this.correoActual.set(correo);
      this.items.set(
        JSON.parse(localStorage.getItem(`carrito_${correo}`) ?? '[]') as ItemCarrito[]
      );
      this.historial.set(
        JSON.parse(localStorage.getItem(`historial_${correo}`) ?? '[]') as PedidoHistorial[]
      );
    });

    effect(() => {
      const correo = this.correoActual();
      const items = this.items();
      const historial = this.historial();

      if (!correo || !this.auth.estaLogueado()) {
        return;
      }

      localStorage.setItem(`carrito_${correo}`, JSON.stringify(items));
      localStorage.setItem(`historial_${correo}`, JSON.stringify(historial));
    });
  }

  agregar(plato: Plato) {
    this.items.update(lista => {
      const yaEsta = lista.find(i => i.plato.id === plato.id);
      return yaEsta
        ? lista.map(i => (i.plato.id === plato.id ? { ...i, cantidad: i.cantidad + 1 } : i))
        : [...lista, { plato, cantidad: 1 }];
    });
  }

  cambiar(id: number, delta: number) {
    this.items.update(lista =>
      lista
        .map(i => (i.plato.id === id ? { ...i, cantidad: i.cantidad + delta } : i))
        .filter(i => i.cantidad > 0)
    );
  }

  quitar(id: number) {
    this.items.update(lista => lista.filter(i => i.plato.id !== id));
  }

  vaciar() {
    this.items.set([]);
  }

  guardarEnHistorial(datos: {
    id?: number;
    modalidad: string;
    detalleEntrega: string;
  }) {
    if (!this.auth.estaLogueado()) {
      return;
    }

    const pedido: PedidoHistorial = {
      id: datos.id ?? Date.now(),
      fecha: new Date().toISOString(),
      modalidad: datos.modalidad,
      detalleEntrega: datos.detalleEntrega,
      items: this.items().map((item) => ({
        ...item,
        plato: { ...item.plato },
      })),
      total: this.total(),
    };

    this.historial.update((lista) => [pedido, ...lista]);
    this.vaciar();
  }
}
