import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { ReporteDia } from '../models/reporte';

@Injectable({ providedIn: 'root' })
export class ReporteApi {
  private http = inject(HttpClient);
  private urlReportes = 'http://localhost:5218/reportes';

  obtenerReporteDia(fecha?: string) {
    let params = new HttpParams();
    if (fecha) {
      params = params.set('fecha', fecha);
    }
    return this.http.get<ReporteDia>(`${this.urlReportes}/dia`, { params });
  }
}
