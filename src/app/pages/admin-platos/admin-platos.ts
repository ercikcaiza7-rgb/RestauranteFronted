import { Component, inject, signal, OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MenuApi } from '../../services/menu-api';
import { Plato } from '../../models/plato';
import { Categoria } from '../../models/categoria';

@Component({
  selector: 'app-admin-platos',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './admin-platos.html',
  styleUrl: './admin-platos.css',
})
export class AdminPlatos implements OnInit {
  private menuApi = inject(MenuApi);

  platos = signal<Plato[]>([]);
  categorias = signal<Categoria[]>([]);
  cargando = signal(true);
  error = signal('');
  mensajeExito = signal('');
  platoAEliminar = signal<Plato | null>(null);

  ngOnInit() {
    this.cargarDatos();
  }

  cargarDatos() {
    this.cargando.set(true);
    this.error.set('');

    this.menuApi.categorias().subscribe({
      next: (cats) => this.categorias.set(cats),
      error: () => {},
    });

    this.menuApi.listar().subscribe({
      next: (lista) => {
        this.platos.set(lista);
        this.cargando.set(false);
      },
      error: (err: Error) => {
        this.error.set(err.message);
        this.cargando.set(false);
      },
    });
  }

    nombreCategoria(plato: Plato): string {
    if (plato.categoria) return plato.categoria;
    const cat = this.categorias().find((c) => c.id === plato.categoriaId);
    return cat ? cat.nombre : 'Sin categoría';
  }


  pedirConfirmacion(plato: Plato) {
    this.mensajeExito.set('');
    this.error.set('');
    this.platoAEliminar.set(plato);
  }

  cancelarEliminacion() {
    this.platoAEliminar.set(null);
  }

  confirmarEliminacion() {
    const plato = this.platoAEliminar();
    if (!plato) return;

    this.menuApi.eliminar(plato.id).subscribe({
      next: () => {
        this.platos.update((lista) => lista.filter((p) => p.id !== plato.id));
        this.mensajeExito.set(`El plato "${plato.nombre}" fue eliminado correctamente.`);
        this.platoAEliminar.set(null);
      },
      error: (err: Error) => {
        this.error.set(err.message);
        this.platoAEliminar.set(null);
      },
    });
  }
}
