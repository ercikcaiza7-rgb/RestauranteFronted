import { Injectable, computed, effect, signal } from '@angular/core';
import { ItemCarrito } from '../models/carrito';
import { Plato } from '../models/plato';

@Injectable({ providedIn: 'root' })
export class Carrito {
  items = signal<ItemCarrito[]>(JSON.parse(localStorage.getItem('carrito') ?? '[]'));

  cantidad = computed(() => this.items().reduce((suma, i) => suma + i.cantidad, 0));
  total = computed(() => this.items().reduce((suma, i) => suma + i.plato.precio * i.cantidad, 0));

  constructor() {
    effect(() => localStorage.setItem('carrito', JSON.stringify(this.items())));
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
}
