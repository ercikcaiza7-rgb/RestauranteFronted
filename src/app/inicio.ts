import { Component, computed, inject, OnDestroy, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AuthApi } from './services/auth-api';
import { Carrito } from './services/carrito';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink],
  templateUrl: './pages/inicio/inicio.html',
  styleUrl: './pages/inicio/inicio.css',
})
export class Inicio implements OnDestroy {
  auth = inject(AuthApi);
  carrito = inject(Carrito);
  private route = inject(ActivatedRoute);
  private carouselInterval?: ReturnType<typeof setInterval>;

  readonly specialties = [
    { name: 'Churrasco', category: 'Parrilla', price: '$8.50', image: '/platos/churrasco.jpg' },
    { name: 'Ceviche de camarón', category: 'Ceviches', price: '$7.50', image: '/platos/ceviche-camaron.jpg' },
    { name: 'Encebollado', category: 'Sopas', price: '$6.00', image: '/platos/encebollado.jpg' },
    { name: 'Bolón verde', category: 'Desayunos', price: '$4.50', image: '/platos/bolon-verde.jpg' },
    { name: 'Seco de pollo', category: 'Tradicional', price: '$7.00', image: '/platos/seco-pollo.jpg' },
    { name: 'Tres leches', category: 'Postres', price: '$4.00', image: '/platos/tres-leches.jpg' },
  ];

  readonly carouselIndex = signal(0);
  readonly visibleSpecialties = computed(() => {
    const current = this.carouselIndex();
    return this.specialties.map((_, offset) => this.specialties[(current + offset) % this.specialties.length]).slice(0, 3);
  });

  constructor() {
    const mesa = Number(this.route.snapshot.queryParamMap.get('mesa'));
    if (Number.isInteger(mesa) && mesa > 0) {
      this.carrito.mesaSeleccionada.set(mesa);
    }
    this.startCarousel();
  }

  ngOnDestroy(): void {
    this.stopCarousel();
  }

  startCarousel(): void {
    this.stopCarousel();
    this.carouselInterval = setInterval(() => this.nextSpecialty(), 4500);
  }

  stopCarousel(): void {
    if (this.carouselInterval) {
      clearInterval(this.carouselInterval);
      this.carouselInterval = undefined;
    }
  }

  nextSpecialty(): void {
    this.carouselIndex.update((index) => (index + 1) % this.specialties.length);
  }

  previousSpecialty(): void {
    this.carouselIndex.update((index) => (index - 1 + this.specialties.length) % this.specialties.length);
  }

  goToSpecialty(index: number): void {
    this.carouselIndex.set(index);
  }
}
