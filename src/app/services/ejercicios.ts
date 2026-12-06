import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface Ejercicio {
  _id: string;
  titulo: string;
  nivel: string;
  consigna: string;
  opciones: string[];
  respuestaCorrecta: string;
  pista?: string;
  esMuestra: boolean;
}

@Service()
export class EjerciciosService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/ejercicios`;

  listar() {
    return this.http.get<{ ejercicios: Ejercicio[] }>(this.url);
  }

  obtener(id: string) {
    return this.http.get<{ ejercicio: Ejercicio }>(`${this.url}/${id}`);
  }

  crear(datos: Omit<Ejercicio, '_id'>) {
    return this.http.post<{ mensaje: string; ejercicio: Ejercicio }>(this.url, datos);
  }

  actualizar(id: string, datos: Omit<Ejercicio, '_id'>) {
    return this.http.put<{ mensaje: string; ejercicio: Ejercicio }>(`${this.url}/${id}`, datos);
  }

  eliminar(id: string) {
    return this.http.delete<{ mensaje: string }>(`${this.url}/${id}`);
  }
}
