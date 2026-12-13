import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { Ejercicio, EjerciciosService } from '../../services/ejercicios';
import { Auth } from '../../services/auth';

@Component({
  imports: [RouterLink],
  selector: 'app-ejercicios',
  styleUrl: './ejercicios.css',
  templateUrl: './ejercicios.html',
})
export class Ejercicios implements OnInit {
  ejercicios = signal<Ejercicio[]>([]);
  cargando = signal(true);
  error = signal('');
  private ejerciciosService = inject(EjerciciosService);
  private auth = inject(Auth);
  esDocente = this.auth.obtenerRol() === 'docente';

  ngOnInit() {
    this.ejerciciosService.listar().subscribe({
      next: (respuesta) => {
        this.ejercicios.set(respuesta.ejercicios);
        this.cargando.set(false);
      },
      error: (respuesta: HttpErrorResponse) => {
        this.error.set(respuesta.error?.mensaje ?? 'No se pudieron cargar los ejercicios.');
        this.cargando.set(false);
      },
    });
  }
}
