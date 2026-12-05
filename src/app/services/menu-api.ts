import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Plato } from '../models/plato';
import { Categoria } from '../models/categoria';

@Injectable({ providedIn: 'root' })
export class MenuApi {
  private http = inject(HttpClient);
  private urlPlatos = 'http://localhost:5218/platos';
  private urlCategorias = 'http://localhost:5218/categorias';

  // --- Categorías ---
  categorias() {
    return this.http.get<Categoria[]>(this.urlCategorias);
  }

  // --- Platos (CRUD) ---
  listar() { 
    return this.http.get<Plato[]>(this.urlPlatos); 
  }

  obtener(id: number) { 
    return this.http.get<Plato>(`${this.urlPlatos}/${id}`); 
  }

    // SoloAdmin: el interceptor pone el token
  crear(p: Omit<Plato, 'id' | 'categoria'>) {
    return this.http.post<Plato>(this.urlPlatos, p);
  }

  actualizar(id: number, p: Omit<Plato, 'id' | 'categoria'>) {
    return this.http.put<Plato>(`${this.urlPlatos}/${id}`, p);
  }


  eliminar(id: number) {
    return this.http.delete<void>(`${this.urlPlatos}/${id}`);
  }
}

