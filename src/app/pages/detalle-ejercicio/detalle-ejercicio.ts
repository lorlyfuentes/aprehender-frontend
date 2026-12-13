import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Ejercicio, EjerciciosService } from '../../services/ejercicios';
import { Auth } from '../../services/auth';
import { Nicoo } from '../../components/nicoo/nicoo';

@Component({
  imports: [RouterLink, Nicoo],
  selector: 'app-detalle-ejercicio',
  styleUrl: './detalle-ejercicio.css',
  templateUrl: './detalle-ejercicio.html',
})
export class DetalleEjercicio implements OnInit {
  ejercicio = signal<Ejercicio | null>(null);
  cargando = signal(true);
  error = signal('');
  eliminando = signal(false);
  errorEliminar = signal('');
  private ruta = inject(ActivatedRoute);
  private ejerciciosService = inject(EjerciciosService);
  private auth = inject(Auth);
  private router = inject(Router);
  esDocente = this.auth.obtenerRol() === 'docente';
  elegida = signal('');
  mensaje = signal('Lee con calma y elige tu respuesta.');

  ngOnInit() {
    const id = this.ruta.snapshot.paramMap.get('id') ?? '';
    this.ejerciciosService.obtener(id).subscribe({
      next: (respuesta) => {
        this.ejercicio.set(respuesta.ejercicio);
        this.cargando.set(false);
      },
      error: (respuesta: HttpErrorResponse) => {
        this.error.set(respuesta.error?.mensaje ?? 'No se pudo cargar el ejercicio.');
        this.cargando.set(false);
      },
    });
  }

  eliminar(id: string) {
    if (!confirm('¿Eliminar este ejercicio? Esta acción no se puede deshacer.')) {
      return;
    }
    this.eliminando.set(true);
    this.errorEliminar.set('');
    this.ejerciciosService.eliminar(id).subscribe({
      next: () => {
        this.router.navigate(['/ejercicios']);
      },
      error: (respuesta: HttpErrorResponse) => {
        this.errorEliminar.set(respuesta.error?.mensaje ?? 'No se pudo eliminar el ejercicio.');
        this.eliminando.set(false);
      },
    });
  }

  elegir(opcion: string, correcta: string) {
    this.elegida.set(opcion);
    this.mensaje.set(opcion === correcta ? '¡Muy bien!' : 'Casi... ¡vuelve a intentarlo!');
  }
}
