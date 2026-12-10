import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';
import { Nicoo } from '../../components/nicoo/nicoo';

@Component({
  imports: [FormsModule, RouterLink, Nicoo],
  selector: 'app-registro',
  styleUrl: './registro.css',
  templateUrl: './registro.html',
})
export class Registro {
  nombre = '';
  correo = '';
  contrasena = '';
  rol = 'familia';
  error = signal('');
  exito = signal('');
  verContrasena = signal(false);
  private auth = inject(Auth);

  alternarContrasena() {
    this.verContrasena.update((valor) => !valor);
  }

  registrarse() {
    this.error.set('');
    this.auth.registro(this.nombre, this.correo, this.contrasena, this.rol).subscribe({
      next: () => {
        if (this.rol === 'familia') {
          this.exito.set('¡Tu cuenta está lista! Ya puedes iniciar sesión.');
        } else {
          this.exito.set('Tu cuenta quedó pendiente. El administrador revisará tus datos y la activará.');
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
            'No se pudo crear la cuenta.',
        );
      },
    });
  }
}
