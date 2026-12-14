import { CurrencyPipe } from '@angular/common';
import { Component, computed, effect, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MenuApi } from '../services/menu-api';
import { Carrito } from '../services/carrito';
import { toSignal } from '@angular/core/rxjs-interop';
import { AuthApi } from '../services/auth-api';
import { Plato } from '../models/plato';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [RouterLink, CurrencyPipe, FormsModule],
  selector: 'app-carta-p',
  styleUrl: './carta-p.css',
  templateUrl: './carta-p.html',
})
export class CartaP {
  private api = inject(MenuApi);
  private auth = inject(AuthApi);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  carrito = inject(Carrito);

  platos = toSignal(this.api.listar(), { initialValue: [] });
  categorias = toSignal(this.api.categorias(), { initialValue: [] });
  busqueda = signal('');
  categoriaFiltro = signal('Todas');
  detalle = signal<Plato | null>(null);
  detalleIndice = signal(0);

  platosFiltrados = computed(() => {
    const texto = this.busqueda().trim().toLowerCase();
    const categoria = this.categoriaFiltro();

    return this.platos().filter((plato) => {
      const coincideTexto =
        !texto ||
        plato.nombre.toLowerCase().includes(texto) ||
        plato.descripcion.toLowerCase().includes(texto);
      const coincideCategoria =
        categoria === 'Todas' || plato.categoria === categoria;

      return coincideTexto && coincideCategoria;
    });
  });

  private fotos = [
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=85',
  ];

  constructor() {
    const mesa = Number(this.route.snapshot.queryParamMap.get('mesa'));
    if (Number.isInteger(mesa) && mesa > 0) {
      this.carrito.mesaSeleccionada.set(mesa);
    }

    const categoriaParam = this.route.snapshot.queryParamMap.get('categoria');
    if (categoriaParam) {
      effect(() => {
        const categorias = this.categorias();
        const categoriaId = Number(categoriaParam);
        const categoria = categorias.find((item) =>
          Number.isInteger(categoriaId)
            ? item.id === categoriaId
            : item.nombre === categoriaParam
        );

        if (categoria) {
          this.categoriaFiltro.set(categoria.nombre);
        } else if (!Number.isInteger(categoriaId)) {
          this.categoriaFiltro.set(categoriaParam);
        }
      });
    }
  }

  fotoPlato(plato: Plato, indice: number): string {
    if (plato.imagen) return plato.imagen;

    const hashCategoria = [...plato.categoria].reduce(
      (hash, letra) => hash + letra.charCodeAt(0),
      0
    );
    return this.fotos[(indice + hashCategoria) % this.fotos.length];
  }

  abrirDetalle(plato: Plato, indice: number) {
    this.detalleIndice.set(indice);
    this.detalle.set(plato);
  }

  cerrarDetalle() {
    this.detalle.set(null);
  }

  intentarAgregar(plato: Plato) {
    if (!this.auth.estaLogueado()) {
      void this.router.navigate(['/login'], {
        queryParams: { returnUrl: '/carta' },
      });
      return;
    }

    this.carrito.agregar(plato);
  }
}
