import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PlanesService } from '../../services/planes';
import { Sesion, SesionesService } from '../../services/sesiones';
import { NuevoProgreso, ProgresoService, TIPOS_ERROR } from '../../services/progreso';

@Component({
  imports: [DatePipe, FormsModule, RouterLink],
  selector: 'app-formulario-progreso',
  styleUrl: './formulario-progreso.css',
  templateUrl: './formulario-progreso.html',
})
export class FormularioProgreso implements OnInit {
  private ruta = inject(ActivatedRoute);
  private router = inject(Router);
  private planesService = inject(PlanesService);
  private sesionesService = inject(SesionesService);
  private progresoService = inject(ProgresoService);

  ninoId = this.ruta.snapshot.paramMap.get('ninoId') ?? '';
  private planId = '';

  fecha = '';
  tipoError = '';
  intentos: number | null = null;
  errores: number | null = null;
  sesionId = '';
  nota = '';

  tiposError = TIPOS_ERROR;
  sesiones = signal<Sesion[]>([]);
  cargando = signal(true);
  enviando = signal(false);
  error = signal('');

  hoy = this.fechaDeHoy();

  ngOnInit() {
    this.planesService.obtenerDelNino(this.ninoId).subscribe({
      next: (respuesta) => {
        this.planId = respuesta.plan.id;
        this.cargando.set(false);
        this.sesionesService.listarDelPlan(this.planId).subscribe({
          next: (lista) => this.sesiones.set(lista.sesiones),
        });
      },
      error: (respuesta: HttpErrorResponse) => {
        this.error.set(respuesta.error?.mensaje ?? 'No se pudo cargar el plan del niño.');
        this.cargando.set(false);
      },
    });
  }

  guardar() {
    this.error.set('');

    const intentos = Number(this.intentos);
    const errores = Number(this.errores);

    if (!intentos || intentos < 1) {
      this.error.set('Los intentos deben ser 1 o más.');
      return;
    }

    if (this.errores === null || errores < 0 || errores > intentos) {
      this.error.set('Los errores deben ser de cero hasta el número de intentos.');
      return;
    }

    const datos: NuevoProgreso = {
      planId: this.planId,
      fecha: this.fecha,
      tipoError: this.tipoError,
      intentos,
      errores,
      nota: this.nota.trim(),
    };

    if (this.sesionId) {
      datos.sesionId = this.sesionId;
    }

    this.enviando.set(true);

    this.progresoService.registrar(datos).subscribe({
      next: () => {
        this.router.navigate(['/ninos', this.ninoId, 'ficha']);
      },
      error: (respuesta: HttpErrorResponse) => {
        this.error.set(
          respuesta.error?.errores?.[0]?.msg ??
            respuesta.error?.mensaje ??
            'No se pudo registrar el progreso.',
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
