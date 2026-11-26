import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MenuApi } from '../services/menu-api';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  imports: [RouterLink, CurrencyPipe], 
  selector: 'app-carta-p',
  styleUrl: './carta-p.css',
  templateUrl: './carta-p.html',
})
export class CartaP {
  private api = inject(MenuApi);
  
  platos = toSignal(this.api.platos(), { initialValue: [] });
  categorias = toSignal(this.api.categorias(), { initialValue: [] }); // <-- Nuevo
}
