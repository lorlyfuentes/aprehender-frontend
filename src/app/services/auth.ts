import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Service()
export class Auth {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/usuarios`;

  login(correo: string, contrasena: string) {
    return this.http.post<{ mensaje: string; token: string }>(`${this.url}/login`, {
      correo,
      contrasena,
    });
  }

  registro(nombre: string, correo: string, contrasena: string, rol: string) {
    return this.http.post<{ mensaje: string }>(`${this.url}/registro`, {
      nombre,
      correo,
      contrasena,
      rol,
    });
  }

  guardarToken(token: string) {
    localStorage.setItem('token', token);
  }

  obtenerToken() {
    return localStorage.getItem('token');
  }

  obtenerRol() {
    return this.leerDatosDelToken()?.rol ?? null;
  }

  obtenerId() {
    return this.leerDatosDelToken()?.id ?? null;
  }

  private leerDatosDelToken() {
    const token = this.obtenerToken();
    if (!token) {
      return null;
    }
    const datos = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(datos));
  }

  cerrarSesion() {
    localStorage.removeItem('token');
  }
}
