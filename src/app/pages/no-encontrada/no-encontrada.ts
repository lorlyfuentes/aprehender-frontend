import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';
import { Nicoo } from '../../components/nicoo/nicoo';

@Component({
  imports: [RouterLink, Nicoo],
  selector: 'app-no-encontrada',
  styleUrl: './no-encontrada.css',
  templateUrl: './no-encontrada.html',
})
export class NoEncontrada {
  private auth = inject(Auth);

  inicio = this.rutaDeInicio(this.auth.obtenerRol());

  private rutaDeInicio(rol: string | null) {
    if (rol === 'familia') {
      return '/mis-ninos';
    }
    if (rol === 'admin') {
      return '/admin/cuentas';
    }
    if (rol === 'docente' || rol === 'terapeuta') {
      return '/ninos-asignados';
    }
    return '/login';
  }
}
