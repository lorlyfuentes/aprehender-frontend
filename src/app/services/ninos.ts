import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface Nino {
  id: string;
  nombres: string;
  apellidos: string;
  grado: string;
}

@Service()
export class NinosService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/ninos`;

  listarMisNinos() {
    return this.http.get<{ ninos: Nino[] }>(this.url);
  }
}
