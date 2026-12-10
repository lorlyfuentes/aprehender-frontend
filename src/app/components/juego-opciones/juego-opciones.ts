import { Component, computed, inject, input, output, signal } from '@angular/core';
import { Ronda } from '../../services/juegos';
import { VozService } from '../../services/voz';
import { Nicoo } from '../nicoo/nicoo';

@Component({
  imports: [Nicoo],
  selector: 'app-juego-opciones',
  styleUrl: './juego-opciones.css',
  templateUrl: './juego-opciones.html',
})
export class JuegoOpciones {
  rondas = input.required<Ronda[]>();
  terminar = output<{ intentos: number; errores: number }>();

  indice = signal(0);
  elegida = signal('');
  acerto = signal(false);
  mensaje = signal('Elige tu respuesta.');
  private intentos = 0;
  private errores = 0;
  private voz = inject(VozService);

  ronda = computed(() => this.rondas()[this.indice()]);
  esUltima = computed(() => this.indice() === this.rondas().length - 1);

  escuchar(texto: string) {
    this.voz.hablar(texto);
  }

  elegir(opcion: string) {
    if (this.acerto()) {
      return;
    }
    this.intentos++;
    this.elegida.set(opcion);
    if (opcion === this.ronda().correcta) {
      this.acerto.set(true);
      this.mensaje.set('¡Muy bien!');
    } else {
      this.errores++;
      this.mensaje.set('Casi... ¡intenta otra vez!');
    }
  }

  siguiente() {
    if (this.esUltima()) {
      this.terminar.emit({ intentos: this.intentos, errores: this.errores });
      return;
    }
    this.indice.update((valor) => valor + 1);
    this.elegida.set('');
    this.acerto.set(false);
    this.mensaje.set('Elige tu respuesta.');
  }
}
