import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface AvanceObjetivo {
  descripcion: string;
  avance: string;
  comentario?: string;
}

export interface Firma {
  usuario: string;
  nombre: string;
  rol: string;
  fecha: string;
}

export interface Informe {
  id: string;
  planId: string;
  tipo: string;
  periodoInicio: string;
  periodoFin: string;
  elaboradoPor: { _id: string; nombre: string; rol: string } | null;
  avanceObjetivos: AvanceObjetivo[];
  queMejoro: string;
  queFalta: string;
  ajustes: string;
  recomendacionSiguienteNivel?: string;
  firmas: Firma[];
}

export interface NuevoInforme {
  planId: string;
  tipo: string;
  periodoInicio: string;
  periodoFin: string;
  avanceObjetivos: AvanceObjetivo[];
  queMejoro: string;
  queFalta: string;
  ajustes?: string;
  recomendacionSiguienteNivel?: string;
}

export const AVANCES = [
  { valor: 'logrado', texto: 'Logrado' },
  { valor: 'en_proceso', texto: 'En proceso' },
  { valor: 'sin_avance', texto: 'Sin avance' },
];

@Service()
export class InformesService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/informes`;

  listarDelNino(ninoId: string) {
    return this.http.get<{ informes: Informe[] }>(`${this.url}/nino/${ninoId}`);
  }

  listarDelPlan(planId: string) {
    return this.http.get<{ informes: Informe[] }>(`${this.url}/plan/${planId}`);
  }

  crear(datos: NuevoInforme) {
    return this.http.post<{ mensaje: string; id: string }>(this.url, datos);
  }

  firmar(id: string) {
    return this.http.post<{ mensaje: string; firmas: Firma[] }>(`${this.url}/${id}/firmar`, {});
  }
}
