import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';
import { Nicoo } from '../../components/nicoo/nicoo';

@Component({
  imports: [RouterLink, Nicoo],
  selector: 'app-bienvenida',
  styleUrl: './bienvenida.css',
  templateUrl: './bienvenida.html',
})
export class Bienvenida {
  private auth = inject(Auth);
  private router = inject(Router);

  constructor() {
    const inicio = this.rutaDeInicio(this.auth.obtenerRol());
    if (inicio) {
      this.router.navigateByUrl(inicio);
    }
  }

  irA(evento: Event, id: string) {
    evento.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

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
    return null;
  }
}
