import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Auth } from '../../services/auth';
import { Nicoo } from '../nicoo/nicoo';
import { MenuAdmin } from '../menu-admin/menu-admin';
import { MenuProfesional } from '../menu-profesional/menu-profesional';

@Component({
  imports: [RouterOutlet, Nicoo, MenuAdmin, MenuProfesional],
  selector: 'app-marco',
  styleUrl: './marco.css',
  templateUrl: './marco.html',
})
export class Marco {
  private auth = inject(Auth);
  private router = inject(Router);
  rol = this.auth.obtenerRol();

  salir() {
    this.auth.cerrarSesion();
    this.router.navigate(['/login']);
  }
}
