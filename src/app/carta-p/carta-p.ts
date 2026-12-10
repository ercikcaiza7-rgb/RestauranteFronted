import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MenuApi } from '../services/menu-api';
import { Carrito } from '../services/carrito';
import { toSignal } from '@angular/core/rxjs-interop';
import { AuthApi } from '../services/auth-api';
import { Plato } from '../models/plato';

@Component({
  imports: [RouterLink, CurrencyPipe],
  selector: 'app-carta-p',
  styleUrl: './carta-p.css',
  templateUrl: './carta-p.html',
})
export class CartaP {
  private api = inject(MenuApi);
  private auth = inject(AuthApi);
  private router = inject(Router);
  carrito = inject(Carrito);

  platos = toSignal(this.api.listar(), { initialValue: [] });
  categorias = toSignal(this.api.categorias(), { initialValue: [] });

  private fotos = [
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=85',
  ];

  fotoPlato(plato: Plato, indice: number): string {
    const hashCategoria = [...plato.categoria].reduce(
      (hash, letra) => hash + letra.charCodeAt(0),
      0
    );
    return this.fotos[(indice + hashCategoria) % this.fotos.length];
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
