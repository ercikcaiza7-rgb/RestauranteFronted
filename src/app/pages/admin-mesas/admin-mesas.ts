import { Component, OnDestroy, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../environments/environment';

interface Mesa {
  id: number;
  numero: number;
  capacidad: number;
}

@Component({
  standalone: true,
  selector: 'app-admin-mesas',
  imports: [FormsModule],
  templateUrl: './admin-mesas.html',
  styleUrl: './admin-mesas.css',
})
export class AdminMesas implements OnDestroy {
  private http = inject(HttpClient);
  private urlMesas = `${environment.apiUrl}/mesas`;

  mesas = signal<Mesa[]>([]);
  numero = signal(1);
  capacidad = signal(2);
  cargando = signal(true);
  creando = signal(false);
  error = signal('');
  mensajeExito = signal('');
  mesaAEliminar = signal<Mesa | null>(null);
  mesaQr = signal<Mesa | null>(null);
  qrUrl = signal('');
  qrCargando = signal(false);

  constructor() {
    this.cargar();
  }

  cargar() {
    this.cargando.set(true);
    this.error.set('');

    this.http.get<Mesa[]>(this.urlMesas).subscribe({
      next: (mesas) => {
        this.mesas.set(mesas);
        this.cargando.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.error.set(this.obtenerError(err, 'No se pudieron cargar las mesas.'));
        this.cargando.set(false);
      },
    });
  }

  crear() {
    const numero = Number(this.numero());
    const capacidad = Number(this.capacidad());

    if (!Number.isInteger(numero) || numero <= 0 || !Number.isInteger(capacidad) || capacidad <= 0) {
      this.error.set('El número y la capacidad deben ser enteros mayores a cero.');
      return;
    }

    this.creando.set(true);
    this.error.set('');
    this.mensajeExito.set('');

    this.http.post<Mesa>(this.urlMesas, { numero, capacidad }).subscribe({
      next: (mesa) => {
        this.mesas.update((lista) => [...lista, mesa]);
        this.numero.set(numero + 1);
        this.capacidad.set(2);
        this.creando.set(false);
        this.mensajeExito.set(`Mesa #${mesa.numero} creada correctamente.`);
      },
      error: (err: HttpErrorResponse) => {
        this.error.set(this.obtenerError(err, 'No se pudo crear la mesa.'));
        this.creando.set(false);
      },
    });
  }

  pedirConfirmacion(mesa: Mesa) {
    this.error.set('');
    this.mensajeExito.set('');
    this.mesaAEliminar.set(mesa);
  }

  cancelarEliminacion() {
    this.mesaAEliminar.set(null);
  }

  confirmarEliminacion() {
    const mesa = this.mesaAEliminar();
    if (!mesa) return;

    this.http.delete<void>(`${this.urlMesas}/${mesa.id}`).subscribe({
      next: () => {
        this.mesas.update((lista) => lista.filter((item) => item.id !== mesa.id));
        this.mesaAEliminar.set(null);
        this.mensajeExito.set(`Mesa #${mesa.numero} eliminada correctamente.`);
        if (this.mesaQr()?.id === mesa.id) {
          this.limpiarQr();
        }
      },
      error: (err: HttpErrorResponse) => {
        this.error.set(this.obtenerError(err, 'No se pudo eliminar la mesa.'));
        this.mesaAEliminar.set(null);
      },
    });
  }

  verQr(mesa: Mesa) {
    this.qrCargando.set(true);
    this.error.set('');
    this.mensajeExito.set('');

    this.http.get(`${this.urlMesas}/${mesa.id}/qr`, {
      responseType: 'blob',
    }).subscribe({
      next: (blob) => {
        this.limpiarQr();
        this.mesaQr.set(mesa);
        this.qrUrl.set(URL.createObjectURL(blob));
        this.qrCargando.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.error.set(this.obtenerError(err, 'No se pudo cargar el código QR.'));
        this.qrCargando.set(false);
      },
    });
  }

  imprimirQr() {
    const url = this.qrUrl();
    if (!url) return;

    const ventana = window.open('', '_blank');
    if (!ventana) {
      this.error.set('No se pudo abrir la ventana de impresión.');
      return;
    }

    ventana.document.write(`
      <!doctype html>
      <html>
        <head><title>Código QR - Mesa ${this.mesaQr()?.numero ?? ''}</title></head>
        <body style="margin:0;display:grid;place-items:center;min-height:100vh;">
          <img src="${url}" alt="Código QR de la mesa" style="max-width:90vw;max-height:90vh;" />
        </body>
      </html>
    `);
    ventana.document.close();
    ventana.focus();
    ventana.onload = () => ventana.print();
  }

  ngOnDestroy() {
    this.limpiarQr();
  }

  private limpiarQr() {
    const url = this.qrUrl();
    if (url) URL.revokeObjectURL(url);
    this.qrUrl.set('');
    this.mesaQr.set(null);
  }

  private obtenerError(err: HttpErrorResponse, fallback: string): string {
    if (typeof err.error === 'string' && err.error) return err.error;
    return err.error?.mensaje ?? err.error?.detail ?? fallback;
  }
}
