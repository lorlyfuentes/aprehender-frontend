import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NinoAsignado, NinosService } from '../../services/ninos';
import { PlanesService } from '../../services/planes';
import { AVANCES, Informe, InformesService } from '../../services/informes';

@Component({
  imports: [DatePipe, RouterLink],
  selector: 'app-ver-informe',
  styleUrl: './ver-informe.css',
  templateUrl: './ver-informe.html',
})
export class VerInforme implements OnInit {
  private ruta = inject(ActivatedRoute);
  private ninosService = inject(NinosService);
  private planesService = inject(PlanesService);
  private informesService = inject(InformesService);

  ninoId = this.ruta.snapshot.paramMap.get('ninoId') ?? '';
  informeId = this.ruta.snapshot.paramMap.get('informeId') ?? '';

  nino = signal<NinoAsignado | null>(null);
  informe = signal<Informe | null>(null);
  cargando = signal(true);
  error = signal('');

  nombreGrado: Record<string, string> = {
    transicion: 'Transición',
    primero: 'Primero',
    segundo: 'Segundo',
    tercero: 'Tercero',
    cuarto: 'Cuarto',
    quinto: 'Quinto',
  };

  nombreTipoInforme: Record<string, string> = {
    seguimiento: 'Informe de seguimiento',
    final: 'Informe final',
  };

  ngOnInit() {
    this.ninosService.listarAsignados().subscribe({
      next: (respuesta) => {
        this.nino.set(respuesta.ninos.find((item) => item.id === this.ninoId) ?? null);
      },
    });

    this.planesService.obtenerDelNino(this.ninoId).subscribe({
      next: (respuesta) => {
        this.informesService.listarDelPlan(respuesta.plan.id).subscribe({
          next: (lista) => {
            const encontrado = lista.informes.find((item) => item.id === this.informeId);
            if (encontrado) {
              this.informe.set(encontrado);
            } else {
              this.error.set('No encontramos este informe.');
            }
            this.cargando.set(false);
          },
          error: (respuesta: HttpErrorResponse) => this.mostrarError(respuesta),
        });
      },
      error: (respuesta: HttpErrorResponse) => this.mostrarError(respuesta),
    });
  }

  textoAvance(valor: string) {
    return AVANCES.find((avance) => avance.valor === valor)?.texto ?? valor;
  }

  descargarPdf() {
    window.print();
  }

  private mostrarError(respuesta: HttpErrorResponse) {
    this.error.set(respuesta.error?.mensaje ?? 'No se pudo cargar el informe.');
    this.cargando.set(false);
  }
}
