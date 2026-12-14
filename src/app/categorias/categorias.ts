import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MenuApi } from '../services/menu-api';
import { toSignal } from '@angular/core/rxjs-interop';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-categorias',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './categorias.html',
  styleUrl: './categorias.css',
})
export class Categorias {
  private api = inject(MenuApi);
  categorias = toSignal(this.api.categorias(), { initialValue: [] });
}
