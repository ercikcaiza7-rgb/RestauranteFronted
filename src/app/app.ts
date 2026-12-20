import { Component, HostListener, OnDestroy, OnInit, PLATFORM_ID, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { AuthApi } from './services/auth-api';
import { Carrito } from './services/carrito';
import { Pedidos } from './services/pedidos';
import { Pedido } from './models/pedido';
import { CurrencyPipe } from '@angular/common';
import { isPlatformBrowser } from '@angular/common';

interface PedidoToast {
  pedidoId: number;
  tipo: 'Listo' | 'Entregado';
  titulo: string;
  descripcion: string;
}

@Component({
  imports: [RouterLink, RouterLinkActive, RouterOutlet, CurrencyPipe],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit, OnDestroy {
  protected readonly title = signal('RestauranteItq');
  protected readonly auth = inject(AuthApi);
  carrito = inject(Carrito);
  private readonly router = inject(Router);
  private readonly pedidos = inject(Pedidos);
  private readonly platformId = inject(PLATFORM_ID);
  menuAbierto = signal(false);
  adminMenuAbierto = signal(false);
  toast = signal<PedidoToast | null>(null);
  private intervaloPedidos: ReturnType<typeof setInterval> | null = null;
  private cierreToast: ReturnType<typeof setTimeout> | null = null;
  private readonly notificadosKey = 'restaurante_pedidos_notificados';

  private readonly navegacionSubscription = this.router.events
    .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
    .subscribe(() => this.cerrarMenus());

  ngOnInit() {
    if (!isPlatformBrowser(this.platformId)) return;

    this.consultarPedidosCliente();
    this.intervaloPedidos = setInterval(() => this.consultarPedidosCliente(), 8000);
  }

  ngOnDestroy() {
    if (this.intervaloPedidos) {
      clearInterval(this.intervaloPedidos);
      this.intervaloPedidos = null;
    }
    if (this.cierreToast) {
      clearTimeout(this.cierreToast);
      this.cierreToast = null;
    }
    this.navegacionSubscription.unsubscribe();
  }

  private consultarPedidosCliente() {
    if (!isPlatformBrowser(this.platformId) || this.auth.usuarioActual()?.rol !== 'Cliente') {
      return;
    }

    this.pedidos.activos().subscribe({
      next: (pedidos) => this.procesarEstadosPedidos(pedidos),
      error: () => {},
    });
  }

  private procesarEstadosPedidos(pedidos: Pedido[]) {
    let yaExisteToast = false;

    for (const pedido of pedidos) {
      if (pedido.estado !== 'Listo' && pedido.estado !== 'Entregado') continue;

      const clave = `${pedido.id}_${pedido.estado}`;
      const notificados = this.leerNotificados();
      if (notificados.has(clave) || yaExisteToast || this.toast()?.pedidoId === pedido.id) continue;

      notificados.add(clave);
      sessionStorage.setItem(this.notificadosKey, JSON.stringify([...notificados]));
      yaExisteToast = true;

      const tipo = pedido.estado as 'Listo' | 'Entregado';
      this.mostrarToast({
        pedidoId: pedido.id,
        tipo,
        titulo: tipo === 'Listo' ? '¡Pedido Listo!' : '¡Pedido Entregado!',
        descripcion: tipo === 'Listo'
          ? `Tu pedido #${pedido.id} ya está listo para servir`
          : `Tu pedido #${pedido.id} ha sido entregado. ¡Buen provecho!`,
      });
      break;
    }
  }

  private leerNotificados(): Set<string> {
    try {
      const valores = JSON.parse(sessionStorage.getItem(this.notificadosKey) ?? '[]');
      return new Set(Array.isArray(valores) ? valores.filter((valor): valor is string => typeof valor === 'string') : []);
    } catch {
      return new Set<string>();
    }
  }

  private mostrarToast(toast: PedidoToast) {
    this.toast.set(toast);
    if (this.cierreToast) clearTimeout(this.cierreToast);
    this.cierreToast = setTimeout(() => this.cerrarToast(), 8000);
  }

  cerrarToast() {
    if (this.cierreToast) {
      clearTimeout(this.cierreToast);
      this.cierreToast = null;
    }
    this.toast.set(null);
  }

  toggleMenu() {
    this.menuAbierto.update((abierto) => !abierto);
  }

  cerrarMenus() {
    this.adminMenuAbierto.set(false);
    this.menuAbierto.set(false);
  }

  cerrarAdminMenu() {
    this.adminMenuAbierto.set(false);
  }

  onAdminMenuToggle(event: Event) {
    const details = event.target as HTMLDetailsElement;
    this.adminMenuAbierto.set(details.open);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement | null;
    if (target && !target.closest('.admin-dropdown')) {
      this.cerrarAdminMenu();
    }
  }

  salir() {
    this.menuAbierto.set(false);
    this.auth.cerrarSesion();
    this.router.navigate(['/login']);
  }
}
