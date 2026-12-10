import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface Usuario {
  _id: string;
  nombre: string;
  correo: string;
  rol: string;
  estadoCuenta?: string;
}

export interface Profesional {
  _id: string;
  nombre: string;
  rol: string;
}

@Service()
export class UsuariosService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/usuarios`;

  listarPendientes() {
    return this.http.get<{ usuarios: Usuario[] }>(`${this.url}/pendientes`);
  }

  listarProfesionales() {
    return this.http.get<{ profesionales: Profesional[] }>(`${this.url}/profesionales`);
  }

  activar(id: string) {
    return this.http.put<{ mensaje: string; usuario: Usuario }>(`${this.url}/${id}/activar`, {});
  }
}
