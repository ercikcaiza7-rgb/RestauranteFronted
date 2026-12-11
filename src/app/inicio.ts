import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AuthApi } from './services/auth-api';
import { Carrito } from './services/carrito';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink],
  template: `
    <main class="inicio">
      <section class="hero">
        <div class="hero-overlay"></div>
        <div class="hero-contenido">
          <span>Restaurante ITQ</span>
          <h1>Sabores que convierten cada comida en un momento.</h1>
          <p>Descubre nuestra carta, elige tus favoritos y recibe tu pedido donde prefieras.</p>
          <div class="hero-actions">
            <a routerLink="/carta" class="btn btn-primario">Ver la Carta</a>
            <a routerLink="/pedido" class="btn btn-secundario">Ver mi pedido ({{ carrito.cantidad() }})</a>
          </div>
        </div>
      </section>

      @if (auth.usuarioActual(); as u) {
        <section class="bienvenida">
          <div>
            <span>Sesión activa</span>
            <h2>Bienvenido, {{ u.nombre }}</h2>
            <p>{{ u.rol }}</p>
          </div>
          <div class="accesos">
            @if (u.rol === 'Administrador') {
              <a routerLink="/admin/platos">Administrar platos</a>
              <a routerLink="/reporte">Reporte del día</a>
            }
            @if (u.rol === 'Cocina' || u.rol === 'Administrador') {
              <a routerLink="/cocina">Pedidos de cocina</a>
            }
            @if (u.rol === 'Mesero' || u.rol === 'Administrador') {
              <a routerLink="/mesero">Panel de mesero</a>
            }
            <button type="button" (click)="auth.cerrarSesion()">Cerrar sesión</button>
          </div>
        </section>
      } @else {
        <section class="cta-login">
          <div>
            <h2>¿Listo para pedir?</h2>
            <p>Inicia sesión para guardar tu carrito y consultar tus pedidos.</p>
          </div>
          <a routerLink="/login" class="btn btn-primario">Iniciar sesión</a>
        </section>
      }
    </main>
  `,
  styles: `
    :host {
      display: block;
      min-height: 100vh;
      background: #fafaf9;
      color: #1c1917;
    }

    .inicio { min-height: 100vh; }

    .hero {
      position: relative;
      min-height: 72vh;
      display: grid;
      place-items: center;
      overflow: hidden;
      background:
        url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1800&q=90')
        center / cover;
    }

    .hero-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(90deg, rgb(28 25 23 / 88%), rgb(28 25 23 / 42%));
    }

    .hero-contenido {
      position: relative;
      z-index: 1;
      width: min(1120px, calc(100% - 2.5rem));
      color: #ffffff;
    }

    .hero-contenido > span,
    .bienvenida span {
      font-size: 0.78rem;
      font-weight: 800;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #fdba74;
    }

    .hero h1 {
      max-width: 760px;
      margin: 0.65rem 0 1rem;
      font-size: clamp(2.7rem, 7vw, 5.5rem);
      line-height: 0.98;
    }

    .hero p {
      max-width: 650px;
      margin: 0 0 1.75rem;
      color: #e7e5e4;
      font-size: clamp(1rem, 2vw, 1.2rem);
    }

    .hero-actions,
    .accesos {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0.85rem 1.2rem;
      border-radius: 0.75rem;
      font-weight: 800;
      text-decoration: none;
    }

    .btn-primario {
      background: #c2410c;
      color: #ffffff;
    }

    .btn-secundario {
      background: rgb(255 255 255 / 12%);
      border: 1px solid rgb(255 255 255 / 55%);
      color: #ffffff;
    }

    .bienvenida,
    .cta-login {
      width: min(1120px, calc(100% - 2.5rem));
      margin: 2rem auto;
      padding: 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1.5rem;
      background: #ffffff;
      border: 1px solid #e7e5e4;
      border-radius: 1rem;
      box-shadow: 0 14px 35px rgb(28 25 23 / 8%);
    }

    .bienvenida h2,
    .cta-login h2 {
      margin: 0.25rem 0;
    }

    .bienvenida p,
    .cta-login p {
      margin: 0;
      color: #57534e;
    }

    .accesos a,
    .accesos button {
      padding: 0.65rem 0.85rem;
      border: 1px solid #d6d3d1;
      border-radius: 0.65rem;
      background: #fafaf9;
      color: #1c1917;
      font-weight: 700;
      text-decoration: none;
      cursor: pointer;
    }

    @media (max-width: 700px) {
      .hero { min-height: 68vh; }
      .bienvenida,
      .cta-login {
        align-items: flex-start;
        flex-direction: column;
      }
    }
  `,
})
export class Inicio {
  auth = inject(AuthApi);
  carrito = inject(Carrito);
  private route = inject(ActivatedRoute);

  constructor() {
    const mesa = Number(this.route.snapshot.queryParamMap.get('mesa'));
    if (Number.isInteger(mesa) && mesa > 0) {
      this.carrito.mesaSeleccionada.set(mesa);
    }
  }
}
