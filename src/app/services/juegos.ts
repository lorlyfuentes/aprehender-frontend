import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface Ronda {
  texto?: string;
  audio?: string;
  opciones?: string[];
  correcta?: string;
  extra?: string[];
  letra?: string;
  palabras?: string[];
  correctas?: string[];
}

export interface Juego {
  _id: string;
  semana: number;
  sesion: number;
  titulo: string;
  descripcion: string;
  mecanica: string;
  habilidad: string;
  foco: string;
  consigna: string;
  tipoError: string;
  cuaderno?: string;
  disponible?: boolean;
  rondas?: Ronda[];
}

@Service()
export class JuegosService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/juegos`;

  listarPorNino(ninoId: string) {
    return this.http.get<{ nivel: string; semanaActual: number; juegos: Juego[] }>(
      `${this.url}/nino/${ninoId}`,
    );
  }

  obtener(id: string) {
    return this.http.get<{ juego: Juego }>(`${this.url}/${id}`);
  }

  guardarResultado(id: string, datos: { ninoId: string; intentos: number; errores: number }) {
    return this.http.post<{ mensaje: string; id: string }>(`${this.url}/${id}/resultado`, datos);
  }
}
