import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PlanesService } from '../../services/planes';
import { AVANCES, AvanceObjetivo, InformesService, NuevoInforme } from '../../services/informes';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-formulario-informe',
  styleUrl: './formulario-informe.css',
  templateUrl: './formulario-informe.html',
})
export class FormularioInforme implements OnInit {
  private ruta = inject(ActivatedRoute);
  private router = inject(Router);
  private planesService = inject(PlanesService);
  private informesService = inject(InformesService);

  ninoId = this.ruta.snapshot.paramMap.get('ninoId') ?? '';
  private planId = '';

  tipo = 'seguimiento';
  periodoInicio = '';
  periodoFin = '';
  avanceObjetivos: AvanceObjetivo[] = [];
  queMejoro = '';
  queFalta = '';
  ajustes = '';
  recomendacionSiguienteNivel = '';

  avances = AVANCES;
  niveles = ['Exploradores', 'Aventureros', 'Expertos'];

  cargando = signal(true);
  enviando = signal(false);
  error = signal('');

  ngOnInit() {
    this.planesService.obtenerDelNino(this.ninoId).subscribe({
      next: (respuesta) => {
        this.planId = respuesta.plan.id;
        this.avanceObjetivos = respuesta.plan.objetivos.map((objetivo) => ({
          descripcion: objetivo.descripcion,
          avance: '',
          comentario: '',
        }));
        this.cargando.set(false);
      },
      error: (respuesta: HttpErrorResponse) => {
        this.error.set(respuesta.error?.mensaje ?? 'No se pudo cargar el plan del niño.');
        this.cargando.set(false);
      },
    });
  }

  guardar() {
    this.error.set('');

    if (this.avanceObjetivos.some((objetivo) => !objetivo.avance)) {
      this.error.set('Marca el avance de cada objetivo.');
      return;
    }

    if (this.periodoInicio && this.periodoFin && this.periodoFin < this.periodoInicio) {
      this.error.set('La fecha de fin no puede ser antes de la fecha de inicio.');
      return;
    }

    if (!this.queMejoro.trim() || !this.queFalta.trim()) {
      this.error.set('Escribe qué mejoró y qué falta.');
      return;
    }

    if (this.tipo === 'final' && !this.recomendacionSiguienteNivel) {
      this.error.set('El informe final necesita la recomendación de nivel.');
      return;
    }

    const datos: NuevoInforme = {
      planId: this.planId,
      tipo: this.tipo,
      periodoInicio: this.periodoInicio,
      periodoFin: this.periodoFin,
      avanceObjetivos: this.avanceObjetivos.map((objetivo) => ({
        descripcion: objetivo.descripcion,
        avance: objetivo.avance,
        comentario: objetivo.comentario?.trim(),
      })),
      queMejoro: this.queMejoro.trim(),
      queFalta: this.queFalta.trim(),
      ajustes: this.ajustes.trim(),
    };

    if (this.tipo === 'final') {
      datos.recomendacionSiguienteNivel = this.recomendacionSiguienteNivel;
    }

    this.enviando.set(true);

    this.informesService.crear(datos).subscribe({
      next: () => {
        this.router.navigate(['/ninos', this.ninoId, 'ficha']);
      },
      error: (respuesta: HttpErrorResponse) => {
        this.error.set(
          respuesta.error?.errores?.[0]?.msg ??
            respuesta.error?.mensaje ??
            'No se pudo guardar el informe.',
        );
        this.enviando.set(false);
      },
    });
  }
}
