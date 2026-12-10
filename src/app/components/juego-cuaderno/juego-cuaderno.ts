import { Component, computed, inject, input, output, signal } from '@angular/core';
import { Ronda } from '../../services/juegos';
import { VozService } from '../../services/voz';
import { Nicoo } from '../nicoo/nicoo';

@Component({
  imports: [Nicoo],
  selector: 'app-juego-cuaderno',
  styleUrl: './juego-cuaderno.css',
  templateUrl: './juego-cuaderno.html',
})
export class JuegoCuaderno {
  rondas = input.required<Ronda[]>();
  terminar = output<{ intentos: number; errores: number }>();

  indice = signal(0);
  private voz = inject(VozService);

  ronda = computed(() => this.rondas()[this.indice()]);
  esUltima = computed(() => this.indice() === this.rondas().length - 1);

  escuchar(texto: string) {
    this.voz.hablar(texto);
  }

  loHice() {
    if (this.esUltima()) {
      this.terminar.emit({ intentos: this.rondas().length, errores: 0 });
      return;
    }
    this.indice.update((valor) => valor + 1);
  }
}
