import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Categoria } from '../../models/categoria';
import { MenuApi } from '../../services/menu-api';

@Component({
  standalone: true,
  selector: 'app-admin-categorias',
  imports: [FormsModule],
  templateUrl: './admin-categorias.html',
  styleUrl: './admin-categorias.css',
})
export class AdminCategorias implements OnInit {
  private menuApi = inject(MenuApi);

  categorias = signal<Categoria[]>([]);
  nombre = signal('');
  categoriaEditando = signal<Categoria | null>(null);
  categoriaAEliminar = signal<Categoria | null>(null);
  cargando = signal(true);
  guardando = signal(false);
  error = signal('');
  mensajeExito = signal('');

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.cargando.set(true);
    this.error.set('');

    this.menuApi.categorias().subscribe({
      next: (categorias) => {
        this.categorias.set(categorias);
        this.cargando.set(false);
      },
      error: (err: Error) => {
        this.error.set(err.message);
        this.cargando.set(false);
      },
    });
  }

  guardar() {
    const nombre = this.nombre().trim();
    if (!nombre) {
      this.error.set('El nombre de la categoría es obligatorio.');
      return;
    }

    const editando = this.categoriaEditando();
    this.guardando.set(true);
    this.error.set('');
    this.mensajeExito.set('');

    const peticion = editando
      ? this.menuApi.actualizarCategoria(editando.id, { nombre })
      : this.menuApi.crearCategoria({ nombre });

    peticion.subscribe({
      next: (categoria) => {
        if (editando) {
          this.categorias.update((lista) =>
            lista.map((item) => (item.id === categoria.id ? categoria : item))
          );
        } else {
          this.categorias.update((lista) => [...lista, categoria]);
        }

        this.guardando.set(false);
        this.nombre.set('');
        this.categoriaEditando.set(null);
        this.mensajeExito.set(
          editando
            ? `La categoría "${categoria.nombre}" fue actualizada.`
            : `La categoría "${categoria.nombre}" fue creada.`
        );
      },
      error: (err: Error) => {
        this.error.set(err.message);
        this.guardando.set(false);
      },
    });
  }

  editar(categoria: Categoria) {
    this.categoriaEditando.set(categoria);
    this.nombre.set(categoria.nombre);
    this.error.set('');
    this.mensajeExito.set('');
  }

  cancelarEdicion() {
    this.categoriaEditando.set(null);
    this.nombre.set('');
    this.error.set('');
  }

  pedirConfirmacion(categoria: Categoria) {
    this.categoriaAEliminar.set(categoria);
    this.error.set('');
    this.mensajeExito.set('');
  }

  cancelarEliminacion() {
    this.categoriaAEliminar.set(null);
  }

  confirmarEliminacion() {
    const categoria = this.categoriaAEliminar();
    if (!categoria) return;

    this.menuApi.eliminarCategoria(categoria.id).subscribe({
      next: () => {
        this.categorias.update((lista) =>
          lista.filter((item) => item.id !== categoria.id)
        );
        this.categoriaAEliminar.set(null);
        this.mensajeExito.set(
          `La categoría "${categoria.nombre}" fue eliminada.`
        );
      },
      error: (err: Error) => {
        this.error.set(err.message);
        this.categoriaAEliminar.set(null);
      },
    });
  }
}
