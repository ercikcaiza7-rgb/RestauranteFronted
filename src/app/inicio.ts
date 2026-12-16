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
      background: var(--bg-page);
      color: var(--text-primary);
    }

    .inicio {
      max-width: 1200px;
      min-height: 100vh;
      margin: 0 auto;
      padding: 0 20px;
    }

    .hero {
      position: relative;
      min-height: 72vh;
      display: grid;
      place-items: center;
      overflow: hidden;
      border-radius: 24px;
      background:
        url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1800&q=90')
        center / cover;
    }

    .hero-overlay {
      position: absolute;
      inset: 0;
      background:
        linear-gradient(90deg, rgb(24 35 29 / 92%), rgb(24 35 29 / 42%)),
        linear-gradient(0deg, rgb(180 78 42 / 18%), transparent);
    }

    .hero-contenido {
      position: relative;
      z-index: 1;
      width: min(1120px, calc(100% - 2.5rem));
      padding-bottom: clamp(40px, 6vw, 60px);
      color: #ffffff;
    }

    .hero-contenido > span,
    .bienvenida span {
      font-size: 0.78rem;
      font-weight: 800;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #ffd59a;
    }

    .hero h1 {
      max-width: 760px;
      margin: 0.65rem 0 1rem;
      font-family: var(--font-display);
      font-size: clamp(3rem, 8vw, 6.4rem);
      line-height: 0.92;
    }

    .hero p {
      max-width: 650px;
      margin: 0 0 1.75rem;
      color: #f5eadb;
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
      border-radius: var(--radius-md);
      font-weight: 800;
      text-decoration: none;
    }

    .btn-primario {
      background: var(--accent-primary);
      color: #ffffff;
    }

    .btn-secundario {
      background: rgb(255 255 255 / 14%);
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
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-xl);
      box-shadow: var(--shadow-soft);
    }

    .bienvenida h2,
    .cta-login h2 {
      margin: 0.25rem 0;
    }

    .bienvenida p,
    .cta-login p {
      margin: 0;
      color: var(--text-muted);
    }

    .accesos a,
    .accesos button {
      padding: 0.65rem 0.85rem;
      border: 1px solid var(--border-strong);
      border-radius: var(--radius-md);
      background: var(--bg-surface);
      color: var(--text-primary);
      font-weight: 700;
      text-decoration: none;
      cursor: pointer;
    }

    @media (max-width: 700px) {
      .inicio {
        padding: 0 12px;
      }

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
