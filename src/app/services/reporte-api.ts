import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { ReporteDia } from '../models/reporte';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ReporteApi {
  private http = inject(HttpClient);
  private urlReportes = `${environment.apiUrl}/reportes`;

  obtenerReporteDia(fecha?: string) {
    let params = new HttpParams();
    if (fecha) {
      params = params.set('fecha', fecha);
    }
    return this.http.get<ReporteDia>(`${this.urlReportes}/dia`, { params });
  }
}
