import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Ejercicio, EjerciciosService } from '../../services/ejercicios';
import { Objetivo, PlanesService } from '../../services/planes';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-formulario-plan',
  styleUrl: './formulario-plan.css',
  templateUrl: './formulario-plan.html',
})
export class FormularioPlan implements OnInit {
  private ruta = inject(ActivatedRoute);
  private router = inject(Router);
  private planesService = inject(PlanesService);
  private ejerciciosService = inject(EjerciciosService);

  ninoId = this.ruta.snapshot.paramMap.get('ninoId') ?? '';
  editando = this.ruta.snapshot.data['modo'] === 'editar';
  private planId = '';

  nivel = 'Exploradores';
  objetivos: Objetivo[] = [{ habilidad: '', descripcion: '' }];
  ejerciciosElegidos: string[] = [];
  fechaInicio = '';
  fechaRevision = '';
  observaciones = '';

  ejercicios = signal<Ejercicio[]>([]);
  cargandoPlan = signal(this.editando);
  enviando = signal(false);
  error = signal('');

  habilidades = [
    { valor: 'lectura', texto: 'Lectura' },
    { valor: 'escritura', texto: 'Escritura' },
    { valor: 'escucha', texto: 'Escucha' },
  ];

  ngOnInit() {
    this.ejerciciosService.listar().subscribe({
      next: (respuesta) => this.ejercicios.set(respuesta.ejercicios),
    });

    if (this.editando) {
      this.planesService.obtenerDelNino(this.ninoId).subscribe({
        next: (respuesta) => {
          const plan = respuesta.plan;
          this.planId = plan.id;
          this.nivel = plan.nivel;
          this.objetivos = plan.objetivos.map((objetivo) => ({
            habilidad: objetivo.habilidad,
            descripcion: objetivo.descripcion,
          }));
          this.ejerciciosElegidos = plan.ejercicios.map((ejercicio) => ejercicio._id);
          this.fechaInicio = plan.fechaInicio.slice(0, 10);
          this.fechaRevision = plan.fechaRevision.slice(0, 10);
          this.observaciones = plan.observaciones;
          this.cargandoPlan.set(false);
        },
        error: (respuesta: HttpErrorResponse) => {
          this.error.set(respuesta.error?.mensaje ?? 'No se pudo cargar el plan.');
          this.cargandoPlan.set(false);
        },
      });
    }
  }

  agregarObjetivo() {
    this.objetivos = [...this.objetivos, { habilidad: '', descripcion: '' }];
  }

  quitarObjetivo(indice: number) {
    this.objetivos = this.objetivos.filter((_, posicion) => posicion !== indice);
  }

  estaElegido(id: string) {
    return this.ejerciciosElegidos.includes(id);
  }

  alternarEjercicio(id: string) {
    this.ejerciciosElegidos = this.estaElegido(id)
      ? this.ejerciciosElegidos.filter((elegido) => elegido !== id)
      : [...this.ejerciciosElegidos, id];
  }

  guardar() {
    this.error.set('');

    const objetivos = this.objetivos.map((objetivo) => ({
      habilidad: objetivo.habilidad,
      descripcion: objetivo.descripcion.trim(),
    }));

    if (objetivos.some((objetivo) => !objetivo.habilidad || !objetivo.descripcion)) {
      this.error.set('Cada objetivo necesita una habilidad y una descripción.');
      return;
    }

    if (this.fechaInicio && this.fechaRevision && this.fechaRevision < this.fechaInicio) {
      this.error.set('La fecha de revisión no puede ser antes de la fecha de inicio.');
      return;
    }

    this.enviando.set(true);

    const respuestas = {
      next: () => {
        this.router.navigate(['/ninos', this.ninoId, 'ficha']);
      },
      error: (respuesta: HttpErrorResponse) => {
        this.error.set(
          respuesta.error?.errores?.[0]?.msg ??
            respuesta.error?.mensaje ??
            'No se pudo guardar el plan.',
        );
        this.enviando.set(false);
      },
    };

    if (this.editando) {
      this.planesService
        .editar(this.planId, {
          nivel: this.nivel,
          objetivos,
          ejercicios: this.ejerciciosElegidos,
          fechaRevision: this.fechaRevision,
          observaciones: this.observaciones.trim(),
        })
        .subscribe(respuestas);
    } else {
      this.planesService
        .crear({
          ninoId: this.ninoId,
          nivel: this.nivel,
          objetivos,
          ejercicios: this.ejerciciosElegidos,
          fechaInicio: this.fechaInicio,
          fechaRevision: this.fechaRevision,
          observaciones: this.observaciones.trim(),
        })
        .subscribe(respuestas);
    }
  }
}
