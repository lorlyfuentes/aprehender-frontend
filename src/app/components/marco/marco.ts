import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Auth } from '../../services/auth';
import { Nicoo } from '../nicoo/nicoo';

@Component({
  imports: [RouterOutlet, Nicoo],
  selector: 'app-marco',
  styleUrl: './marco.css',
  templateUrl: './marco.html',
})
export class Marco {
  private auth = inject(Auth);
  private router = inject(Router);

  salir() {
    this.auth.cerrarSesion();
    this.router.navigate(['/login']);
  }
}
