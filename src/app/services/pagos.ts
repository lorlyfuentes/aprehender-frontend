import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface NuevoPago {
  medioPago: string;
  referencia: string;
  fechaPago: string;
}

export interface PagoPendiente {
  _id: string;
  familia: { _id: string; nombre: string; correo: string } | null;
  monto: number;
  medioPago: string;
  referencia: string;
  fechaPago: string;
  createdAt: string;
}

@Service()
export class PagosService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/pagos`;

  reportar(datos: NuevoPago) {
    return this.http.post<{ id: string; monto: number; estado: string }>(this.url, datos);
  }

  listarPendientes() {
    return this.http.get<{ pagos: PagoPendiente[] }>(`${this.url}/pendientes`);
  }

  aprobar(id: string) {
    return this.http.put<{ mensaje: string }>(`${this.url}/${id}/aprobar`, {});
  }

  rechazar(id: string, motivoRechazo: string) {
    return this.http.put<{ mensaje: string }>(`${this.url}/${id}/rechazar`, { motivoRechazo });
  }
}
