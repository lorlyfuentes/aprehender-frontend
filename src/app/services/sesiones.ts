import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface Sesion {
  id: string;
  fecha: string;
  tipo: string;
  dirigidaPor: { _id: string; nombre: string; rol: string } | null;
  ejercicios: { _id: string; titulo: string }[];
  resultados: string;
  observaciones: string;
  tareasCasa: string[];
}

export interface NuevaSesion {
  planId: string;
  fecha: string;
  tipo: string;
  ejercicios: string[];
  resultados: string;
  observaciones?: string;
  tareasCasa: string[];
}

@Service()
export class SesionesService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/sesiones`;

  listarDelPlan(planId: string) {
    return this.http.get<{ sesiones: Sesion[] }>(`${this.url}/plan/${planId}`);
  }

  registrar(datos: NuevaSesion) {
    return this.http.post<{ mensaje: string; id: string }>(this.url, datos);
  }
}
