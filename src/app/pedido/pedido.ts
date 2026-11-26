import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; // <-- Agregada la 'r' al final

@Component({
  imports: [RouterLink], // <-- Agregado aquí para poder usarlo en el HTML
  selector: 'app-pedido',
  styleUrl: './pedido.css',
  templateUrl: './pedido.html',
})
export class Pedido {
  readonly title = 'Pedido works!';
}