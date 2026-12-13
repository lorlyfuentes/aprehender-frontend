import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';
import { Nicoo } from '../../components/nicoo/nicoo';

@Component({
  imports: [FormsModule, RouterLink, Nicoo],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  correo = '';
  contrasena = '';
  error = signal('');
  verContrasena = signal(false);
  private auth = inject(Auth);
  private router = inject(Router);

  alternarContrasena() {
    this.verContrasena.update((valor) => !valor);
  }

  iniciarSesion() {
    this.error.set('');
    this.auth.login(this.correo, this.contrasena).subscribe({
      next: (respuesta) => {
        this.auth.guardarToken(respuesta.token);
        const rol = this.auth.obtenerRol();
        if (rol === 'familia') {
          this.router.navigate(['/mis-ninos']);
        } else if (rol === 'admin') {
          this.router.navigate(['/admin/cuentas']);
        } else if (rol === 'docente' || rol === 'terapeuta') {
          this.router.navigate(['/ninos-asignados']);
        } else {
          this.router.navigate(['/ejercicios']);
        }
      },
      error: (respuesta) => {
        if (respuesta.status === 0) {
          this.error.set('No hay conexión con el servidor. Intenta más tarde.');
          return;
        }
        this.error.set(
          respuesta.error?.errores?.[0]?.msg ??
            respuesta.error?.mensaje ??
            'No se pudo iniciar sesión.',
        );
      },
    });
  }
}
