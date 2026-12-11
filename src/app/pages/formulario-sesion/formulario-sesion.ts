import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EjercicioDelPlan, PlanesService } from '../../services/planes';
import { SesionesService } from '../../services/sesiones';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-formulario-sesion',
  styleUrl: './formulario-sesion.css',
  templateUrl: './formulario-sesion.html',
})
export class FormularioSesion implements OnInit {
  private ruta = inject(ActivatedRoute);
  private router = inject(Router);
  private planesService = inject(PlanesService);
  private sesionesService = inject(SesionesService);

  ninoId = this.ruta.snapshot.paramMap.get('ninoId') ?? '';
  private planId = '';

  fecha = '';
  tipo = '';
  resultados = '';
  observaciones = '';
  tareas = ['', '', ''];
  ejerciciosElegidos: string[] = [];

  ejerciciosDelPlan = signal<EjercicioDelPlan[]>([]);
  cargando = signal(true);
  enviando = signal(false);
  error = signal('');

  hoy = this.fechaDeHoy();

  tipos = [
    { valor: 'guiada', texto: 'Guiada (con docente o terapeuta)' },
    { valor: 'autonoma', texto: 'Autónoma (en casa)' },
    { valor: 'presencial', texto: 'Presencial' },
  ];

  ngOnInit() {
    this.planesService.obtenerDelNino(this.ninoId).subscribe({
      next: (respuesta) => {
        this.planId = respuesta.plan.id;
        this.ejerciciosDelPlan.set(respuesta.plan.ejercicios);
        this.cargando.set(false);
      },
      error: (respuesta: HttpErrorResponse) => {
        this.error.set(respuesta.error?.mensaje ?? 'No se pudo cargar el plan del niño.');
        this.cargando.set(false);
      },
    });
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
    this.enviando.set(true);

    const tareasCasa = this.tareas.map((tarea) => tarea.trim()).filter((tarea) => tarea !== '');

    this.sesionesService
      .registrar({
        planId: this.planId,
        fecha: this.fecha,
        tipo: this.tipo,
        ejercicios: this.ejerciciosElegidos,
        resultados: this.resultados.trim(),
        observaciones: this.observaciones.trim(),
        tareasCasa,
      })
      .subscribe({
        next: () => {
          this.router.navigate(['/ninos', this.ninoId, 'ficha']);
        },
        error: (respuesta: HttpErrorResponse) => {
          this.error.set(
            respuesta.error?.errores?.[0]?.msg ??
              respuesta.error?.mensaje ??
              'No se pudo registrar la sesión.',
          );
          this.enviando.set(false);
        },
      });
  }

  private fechaDeHoy() {
    const hoy = new Date();
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const dia = String(hoy.getDate()).padStart(2, '0');
    return `${hoy.getFullYear()}-${mes}-${dia}`;
  }
}
