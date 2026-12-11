import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NinoAsignado, NinosService } from '../../services/ninos';
import { Plan, PlanesService } from '../../services/planes';
import { Sesion, SesionesService } from '../../services/sesiones';
import { ProgresoService, ResumenProgreso, TIPOS_ERROR } from '../../services/progreso';
import { Informe, InformesService } from '../../services/informes';

@Component({
  imports: [DatePipe, RouterLink],
  selector: 'app-ficha-nino',
  styleUrl: './ficha-nino.css',
  templateUrl: './ficha-nino.html',
})
export class FichaNino implements OnInit {
  private ruta = inject(ActivatedRoute);
  private ninosService = inject(NinosService);
  private planesService = inject(PlanesService);
  private sesionesService = inject(SesionesService);
  private progresoService = inject(ProgresoService);
  private informesService = inject(InformesService);

  ninoId = this.ruta.snapshot.paramMap.get('ninoId') ?? '';

  nino = signal<NinoAsignado | null>(null);
  plan = signal<Plan | null>(null);
  sinPlan = signal(false);
  sesiones = signal<Sesion[]>([]);
  informes = signal<Informe[]>([]);
  resumen = signal<ResumenProgreso[]>([]);
  cargando = signal(true);
  error = signal('');
  mensaje = signal('');
  confirmandoFinalizar = signal(false);

  nombreGrado: Record<string, string> = {
    transicion: 'Transición',
    primero: 'Primero',
    segundo: 'Segundo',
    tercero: 'Tercero',
    cuarto: 'Cuarto',
    quinto: 'Quinto',
  };

  nombreHabilidad: Record<string, string> = {
    escucha: 'Escucha',
    escritura: 'Escritura',
    lectura: 'Lectura',
  };

  nombreTipoSesion: Record<string, string> = {
    guiada: 'Guiada',
    autonoma: 'Autónoma',
    presencial: 'Presencial',
  };

  nombreTipoInforme: Record<string, string> = {
    seguimiento: 'Seguimiento',
    final: 'Final',
  };

  ngOnInit() {
    this.cargarNino();
    this.cargarPlan();
    this.cargarProgreso();
  }

  cargarNino() {
    this.ninosService.listarAsignados().subscribe({
      next: (respuesta) => {
        this.nino.set(respuesta.ninos.find((item) => item.id === this.ninoId) ?? null);
      },
    });
  }

  cargarPlan() {
    this.planesService.obtenerDelNino(this.ninoId).subscribe({
      next: (respuesta) => {
        this.plan.set(respuesta.plan);
        this.sinPlan.set(false);
        this.cargando.set(false);
        this.cargarSesiones(respuesta.plan.id);
        this.cargarInformes(respuesta.plan.id);
      },
      error: (respuesta: HttpErrorResponse) => {
        if (respuesta.status === 404) {
          this.sinPlan.set(true);
        } else {
          this.error.set(respuesta.error?.mensaje ?? 'No se pudo cargar el plan.');
        }
        this.cargando.set(false);
      },
    });
  }

  cargarSesiones(planId: string) {
    this.sesionesService.listarDelPlan(planId).subscribe({
      next: (respuesta) => this.sesiones.set(respuesta.sesiones),
    });
  }

  cargarInformes(planId: string) {
    this.informesService.listarDelPlan(planId).subscribe({
      next: (respuesta) => this.informes.set(respuesta.informes),
    });
  }

  cargarProgreso() {
    this.progresoService.resumenDelNino(this.ninoId).subscribe({
      next: (respuesta) => this.resumen.set(respuesta.resumen),
    });
  }

  textoError(valor: string) {
    return TIPOS_ERROR.find((tipo) => tipo.valor === valor)?.texto ?? valor;
  }

  pedirConfirmacion() {
    this.confirmandoFinalizar.set(true);
  }

  cancelarFinalizar() {
    this.confirmandoFinalizar.set(false);
  }

  finalizarPlan() {
    const plan = this.plan();
    if (!plan) {
      return;
    }

    this.error.set('');
    this.mensaje.set('');

    this.planesService.finalizar(plan.id).subscribe({
      next: () => {
        this.plan.set(null);
        this.sesiones.set([]);
        this.informes.set([]);
        this.sinPlan.set(true);
        this.confirmandoFinalizar.set(false);
        this.mensaje.set('El plan quedó finalizado. Ya puedes crear uno nuevo.');
      },
      error: (respuesta) => {
        this.error.set(respuesta.error?.mensaje ?? 'No se pudo finalizar el plan.');
        this.confirmandoFinalizar.set(false);
      },
    });
  }
}
