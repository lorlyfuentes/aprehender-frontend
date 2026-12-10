import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Nino, NinosService } from '../../services/ninos';
import { Nicoo } from '../../components/nicoo/nicoo';

@Component({
  imports: [Nicoo, RouterLink],
  selector: 'app-mis-ninos',
  styleUrl: './mis-ninos.css',
  templateUrl: './mis-ninos.html',
})
export class MisNinos implements OnInit {
  ninos = signal<Nino[]>([]);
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
    this.ninosService.listarMisNinos().subscribe({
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
