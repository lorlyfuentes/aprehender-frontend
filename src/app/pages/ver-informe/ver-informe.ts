import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { Auth } from '../../services/auth';
import { NinosService } from '../../services/ninos';
import { PlanesService } from '../../services/planes';
import { AVANCES, Informe, InformesService } from '../../services/informes';

interface DatosNino {
  id: string;
  nombres: string;
  apellidos: string;
  grado: string;
}

@Component({
  imports: [DatePipe, RouterLink],
  selector: 'app-ver-informe',
  styleUrl: './ver-informe.css',
  templateUrl: './ver-informe.html',
})
export class VerInforme implements OnInit {
  private ruta = inject(ActivatedRoute);
  private auth = inject(Auth);
  private ninosService = inject(NinosService);
  private planesService = inject(PlanesService);
  private informesService = inject(InformesService);

  ninoId = this.ruta.snapshot.paramMap.get('ninoId') ?? '';
  informeId = this.ruta.snapshot.paramMap.get('informeId') ?? '';
  esFamilia = this.auth.obtenerRol() === 'familia';
  private miId = this.auth.obtenerId();

  nino = signal<DatosNino | null>(null);
  informe = signal<Informe | null>(null);
  cargando = signal(true);
  error = signal('');

  confirmando = signal(false);
  firmando = signal(false);
  errorFirma = signal('');

  firmas = computed(() => this.informe()?.firmas ?? []);
  yaFirme = computed(() => this.firmas().some((firma) => firma.usuario === this.miId));
  firmaronLosProfesionales = computed(
    () =>
      this.firmas().some((firma) => firma.rol === 'docente') &&
      this.firmas().some((firma) => firma.rol === 'terapeuta'),
  );
  puedeFirmar = computed(
    () => !this.yaFirme() && (!this.esFamilia || this.firmaronLosProfesionales()),
  );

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

  nombreRol: Record<string, string> = {
    docente: 'Docente',
    terapeuta: 'Terapeuta',
    familia: 'Familia',
  };

  ngOnInit() {
    const listaDeNinos: Observable<{ ninos: DatosNino[] }> = this.esFamilia
      ? this.ninosService.listarMisNinos()
      : this.ninosService.listarAsignados();

    listaDeNinos.subscribe({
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

  firmar() {
    const actual = this.informe();
    if (!actual) {
      return;
    }

    this.firmando.set(true);
    this.errorFirma.set('');

    this.informesService.firmar(actual.id).subscribe({
      next: (respuesta) => {
        this.informe.set({ ...actual, firmas: respuesta.firmas });
        this.confirmando.set(false);
        this.firmando.set(false);
      },
      error: (respuesta: HttpErrorResponse) => {
        this.errorFirma.set(respuesta.error?.mensaje ?? 'No se pudo firmar el informe.');
        this.firmando.set(false);
      },
    });
  }

  private mostrarError(respuesta: HttpErrorResponse) {
    this.error.set(respuesta.error?.mensaje ?? 'No se pudo cargar el informe.');
    this.cargando.set(false);
  }
}
