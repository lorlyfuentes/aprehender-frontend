import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface Nino {
  id: string;
  nombres: string;
  apellidos: string;
  grado: string;
}

export interface NinoSinAsignar {
  id: string;
  nombres: string;
  apellidos: string;
  grado: string;
  colegio?: string;
  docente: string | null;
  terapeuta: string | null;
}

export interface NinoAsignado {
  id: string;
  nombres: string;
  apellidos: string;
  fechaNacimiento: string;
  grado: string;
  colegio?: string;
}

export interface NuevoNino {
  tipoDocumento: string;
  numeroDocumento: string;
  nombres: string;
  apellidos: string;
  fechaNacimiento: string;
  grado: string;
  colegio?: string;
  aceptaAutorizacion: boolean;
}

@Service()
export class NinosService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/ninos`;

  listarMisNinos() {
    return this.http.get<{ ninos: Nino[] }>(this.url);
  }

  listarSinAsignar() {
    return this.http.get<{ ninos: NinoSinAsignar[] }>(`${this.url}/sin-asignar`);
  }

  listarAsignados() {
    return this.http.get<{ ninos: NinoAsignado[] }>(`${this.url}/asignados`);
  }

  asignar(id: string, docenteId: string, terapeutaId: string) {
    return this.http.put<{ mensaje: string }>(`${this.url}/${id}/asignar`, {
      docenteId,
      terapeutaId,
    });
  }

  registrar(datos: NuevoNino) {
    return this.http.post<{ id: string }>(this.url, datos);
  }
}
