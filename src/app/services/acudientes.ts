import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface Acudiente {
  tipoDocumento: string;
  numeroDocumento: string;
  nombres: string;
  apellidos: string;
  parentesco: string;
  celular: string;
  ciudad: string;
  autorizacion?: {
    aceptada: boolean;
    esRepresentanteLegal: boolean;
    version: string;
    fecha: string;
  };
}

export interface NuevoAcudiente {
  tipoDocumento: string;
  numeroDocumento: string;
  nombres: string;
  apellidos: string;
  parentesco: string;
  celular: string;
  ciudad: string;
  esRepresentanteLegal: boolean;
  aceptaAutorizacion: boolean;
}

@Service()
export class AcudientesService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/acudientes`;

  obtenerMio() {
    return this.http.get<{ acudiente: Acudiente }>(`${this.url}/mio`);
  }

  guardar(datos: NuevoAcudiente) {
    return this.http.post<{ mensaje: string }>(this.url, datos);
  }
}
