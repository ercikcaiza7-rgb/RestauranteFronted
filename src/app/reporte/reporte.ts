import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ReporteDia } from '../models/reporte';
import { ReporteApi } from '../services/reporte-api';

@Component({
  selector: 'app-reporte',
  standalone: true,
  imports: [CurrencyPipe, FormsModule, RouterLink],
  templateUrl: './reporte.html',
  styleUrl: './reporte.css',
})
export class Reporte implements OnInit {
  private reporteApi = inject(ReporteApi);

  fechaSeleccionada = signal(this.hoyIso());
  reporte = signal<ReporteDia | null>(null);
  cargando = signal(false);
  error = signal('');

  maxPedidosEstado = computed(() => {
    const lista = this.reporte()?.porEstado ?? [];
    return lista.reduce((max, item) => Math.max(max, item.cantidad), 0);
  });

  ngOnInit(): void {
    this.cargarReporte();
  }

  cambiarFecha(nuevaFecha: string): void {
    this.fechaSeleccionada.set(nuevaFecha);
    this.cargarReporte();
  }

  cargarReporte(): void {
    this.cargando.set(true);
    this.error.set('');

    this.reporteApi.obtenerReporteDia(this.fechaSeleccionada()).subscribe({
      next: (data) => {
        this.reporte.set(data);
        this.cargando.set(false);
      },
      error: (err) => {
        this.cargando.set(false);
        this.error.set(err?.error?.error ?? 'No se pudo cargar el reporte del día.');
      },
    });
  }

  porcentajeBarra(cantidad: number): number {
    const max = this.maxPedidosEstado();
    return max > 0 ? Math.round((cantidad / max) * 100) : 0;
  }

  private hoyIso(): string {
    const hoy = new Date();
    const y = hoy.getFullYear();
    const m = String(hoy.getMonth() + 1).padStart(2, '0');
    const d = String(hoy.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }
}
