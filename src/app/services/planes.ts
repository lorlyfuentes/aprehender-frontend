import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface Objetivo {
  habilidad: string;
  descripcion: string;
}

export interface EjercicioDelPlan {
  _id: string;
  titulo: string;
  nivel: string;
}

export interface Plan {
  id: string;
  nivel: string;
  objetivos: Objetivo[];
  ejercicios: EjercicioDelPlan[];
  fechaInicio: string;
  semanas: number;
  sesionesGuiadas: number;
  sesionesAutonomas: number;
  fechaRevision: string;
  observaciones: string;
  estado: string;
}

export interface NuevoPlan {
  ninoId: string;
  nivel: string;
  objetivos: Objetivo[];
  ejercicios: string[];
  fechaInicio: string;
  fechaRevision: string;
  observaciones?: string;
}

export interface CambiosPlan {
  nivel?: string;
  objetivos?: Objetivo[];
  ejercicios?: string[];
  fechaRevision?: string;
  observaciones?: string;
  estado?: string;
}

@Service()
export class PlanesService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/planes`;

  obtenerDelNino(ninoId: string) {
    return this.http.get<{ plan: Plan }>(`${this.url}/nino/${ninoId}`);
  }

  crear(datos: NuevoPlan) {
    return this.http.post<{ mensaje: string; id: string }>(this.url, datos);
  }

  editar(id: string, cambios: CambiosPlan) {
    return this.http.put<{ mensaje: string; id: string; estado: string }>(`${this.url}/${id}`, cambios);
  }

  finalizar(id: string) {
    return this.editar(id, { estado: 'finalizado' });
  }
}
