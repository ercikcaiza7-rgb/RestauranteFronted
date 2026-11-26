import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Plato } from '../models/plato';
import { Categoria } from '../models/categoria'; // <-- Nuevo

@Injectable({ providedIn: 'root' })
export class MenuApi {
  private http = inject(HttpClient);
  private urlPlatos = 'http://localhost:5218/platos';
  private urlCategorias = 'http://localhost:5218/categorias'; // <-- Nuevo

  platos() {
    return this.http.get<Plato[]>(this.urlPlatos);
  }

  // <-- Nuevo método para traer categorías
  categorias() {
    return this.http.get<Categoria[]>(this.urlCategorias);
  }
}
