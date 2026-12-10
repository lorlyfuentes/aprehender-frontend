import { Component, OnInit, inject, signal } from '@angular/core';
import { Usuario, UsuariosService } from '../../services/usuarios';
import { MenuAdmin } from '../../components/menu-admin/menu-admin';

@Component({
  imports: [MenuAdmin],
  selector: 'app-admin-cuentas',
  styleUrl: './admin-cuentas.css',
  templateUrl: './admin-cuentas.html',
})
export class AdminCuentas implements OnInit {
  usuarios = signal<Usuario[]>([]);
  cargando = signal(true);
  error = signal('');
  mensaje = signal('');
  private usuariosService = inject(UsuariosService);

  nombreRol: Record<string, string> = {
    familia: 'Familia',
    docente: 'Docente',
    terapeuta: 'Terapeuta',
    admin: 'Administrador',
  };

  ngOnInit() {
    this.usuariosService.listarPendientes().subscribe({
      next: (respuesta) => {
        this.usuarios.set(respuesta.usuarios);
        this.cargando.set(false);
      },
      error: (respuesta) => {
        this.error.set(respuesta.error?.mensaje ?? 'No se pudieron cargar las cuentas.');
        this.cargando.set(false);
      },
    });
  }

  activar(usuario: Usuario) {
    this.error.set('');
    this.mensaje.set('');
    this.usuariosService.activar(usuario._id).subscribe({
      next: () => {
        this.usuarios.update((lista) => lista.filter((item) => item._id !== usuario._id));
        this.mensaje.set(`Cuenta de ${usuario.nombre} activada.`);
      },
      error: (respuesta) => {
        this.error.set(respuesta.error?.mensaje ?? 'No se pudo activar la cuenta.');
      },
    });
  }
}
