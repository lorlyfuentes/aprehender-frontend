import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NinoAsignado, NinosService } from '../../services/ninos';

@Component({
  imports: [DatePipe, RouterLink],
  selector: 'app-ninos-asignados',
  styleUrl: './ninos-asignados.css',
  templateUrl: './ninos-asignados.html',
})
export class NinosAsignados implements OnInit {
  ninos = signal<NinoAsignado[]>([]);
  cargando = signal(true);
  error = signal('');
  private ninosService = inject(NinosService);

  nombreGrado: Record<string, string> = {
    transicion: 'Transición',
    primero: 'Primero',
    segundo: 'Segundo',
    tercero: 'Tercero',
    cuarto: 'Cuarto',
    quinto: 'Quinto',
  };

  ngOnInit() {
    this.ninosService.listarAsignados().subscribe({
      next: (respuesta) => {
        this.ninos.set(respuesta.ninos);
        this.cargando.set(false);
      },
      error: (respuesta) => {
        this.error.set(respuesta.error?.mensaje ?? 'No se pudo cargar la lista de niños.');
        this.cargando.set(false);
      },
    });
  }
}
