import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { Nino, NinosService } from '../../services/ninos';
import { PlanesService } from '../../services/planes';
import { Informe, InformesService } from '../../services/informes';

type EstadoGrupo = 'cargando' | 'listo' | 'sin-plan' | 'falla';

interface GrupoInformes {
  nino: Nino;
  informes: Informe[];
  estado: EstadoGrupo;
}

@Component({
  imports: [DatePipe, RouterLink],
  selector: 'app-mis-informes',
  styleUrl: './mis-informes.css',
  templateUrl: './mis-informes.html',
})
export class MisInformes implements OnInit {
  private ninosService = inject(NinosService);
  private planesService = inject(PlanesService);
  private informesService = inject(InformesService);

  grupos = signal<GrupoInformes[]>([]);
  cargando = signal(true);
  error = signal('');

  nombreTipoInforme: Record<string, string> = {
    seguimiento: 'Seguimiento',
    final: 'Final',
  };

  ngOnInit() {
    this.ninosService.listarMisNinos().subscribe({
      next: (respuesta) => {
        this.grupos.set(
          respuesta.ninos.map((nino) => ({ nino, informes: [], estado: 'cargando' as EstadoGrupo })),
        );
        this.cargando.set(false);
        respuesta.ninos.forEach((nino) => this.cargarInformes(nino.id));
      },
      error: (respuesta: HttpErrorResponse) => {
        this.error.set(respuesta.error?.mensaje ?? 'No se pudo cargar la lista de niños.');
        this.cargando.set(false);
      },
    });
  }

  estadoFirma(informe: Informe) {
    const firmas = informe.firmas ?? [];
    if (firmas.some((firma) => firma.rol === 'familia')) {
      return 'Firmado por la familia';
    }
    const firmoDocente = firmas.some((firma) => firma.rol === 'docente');
    const firmoTerapeuta = firmas.some((firma) => firma.rol === 'terapeuta');
    if (firmoDocente && firmoTerapeuta) {
      return 'Listo para tu firma';
    }
    if (firmoDocente) {
      return 'Falta la firma del terapeuta';
    }
    if (firmoTerapeuta) {
      return 'Falta la firma del docente';
    }
    return 'Esperando la firma del docente y el terapeuta';
  }

  private cargarInformes(ninoId: string) {
    this.planesService.obtenerDelNino(ninoId).subscribe({
      next: (respuesta) => {
        this.informesService.listarDelPlan(respuesta.plan.id).subscribe({
          next: (lista) => this.actualizar(ninoId, { informes: lista.informes, estado: 'listo' }),
          error: () => this.actualizar(ninoId, { estado: 'falla' }),
        });
      },
      error: (respuesta: HttpErrorResponse) => {
        this.actualizar(ninoId, { estado: respuesta.status === 404 ? 'sin-plan' : 'falla' });
      },
    });
  }

  private actualizar(ninoId: string, cambios: Partial<GrupoInformes>) {
    this.grupos.update((lista) =>
      lista.map((grupo) => (grupo.nino.id === ninoId ? { ...grupo, ...cambios } : grupo)),
    );
  }
}
