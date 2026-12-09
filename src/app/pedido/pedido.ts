import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Carrito } from '../services/carrito';

@Component({
  selector: 'app-pedido',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './pedido.html',
  styleUrl: './pedido.css',
})
export class Pedido {
  carrito = inject(Carrito);
}
