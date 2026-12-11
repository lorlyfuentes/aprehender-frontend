import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface ResumenProgreso {
  tipoError: string;
  intentos: number;
  errores: number;
  registros: number;
  porcentajeError: number;
}

export interface NuevoProgreso {
  planId: string;
  sesionId?: string;
  fecha: string;
  tipoError: string;
  intentos: number;
  errores: number;
  nota?: string;
}

export const TIPOS_ERROR = [
  { valor: 'confunde_b_d', texto: 'Confunde b y d' },
  { valor: 'confunde_p_g_q', texto: 'Confunde p, g y q' },
  { valor: 'confunde_m_n', texto: 'Confunde m y n' },
  { valor: 'omite_letras', texto: 'Omite letras' },
  { valor: 'omite_silabas', texto: 'Omite sílabas' },
  { valor: 'orden_silabas', texto: 'Cambia el orden de las sílabas' },
  { valor: 'separacion_palabras', texto: 'Separación de palabras' },
  { valor: 'mayusculas_puntuacion', texto: 'Mayúsculas y puntuación' },
  { valor: 'otro', texto: 'Otro' },
];

@Service()
export class ProgresoService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/progreso`;

  resumenDelNino(ninoId: string) {
    return this.http.get<{ resumen: ResumenProgreso[] }>(`${this.url}/nino/${ninoId}/resumen`);
  }

  registrar(datos: NuevoProgreso) {
    return this.http.post<{ mensaje: string; id: string }>(this.url, datos);
  }
}
