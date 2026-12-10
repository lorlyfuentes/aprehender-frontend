import { Component, computed, inject, input, output, signal } from '@angular/core';
import { Ronda } from '../../services/juegos';
import { VozService } from '../../services/voz';
import { Nicoo } from '../nicoo/nicoo';

@Component({
  imports: [Nicoo],
  selector: 'app-juego-grid',
  styleUrl: './juego-grid.css',
  templateUrl: './juego-grid.html',
})
export class JuegoGrid {
  rondas = input.required<Ronda[]>();
  terminar = output<{ intentos: number; errores: number }>();

  indice = signal(0);
  encontradas = signal<string[]>([]);
  equivocada = signal('');
  mensaje = signal('Busca las palabras y tócalas.');
  private intentos = 0;
  private errores = 0;
  private voz = inject(VozService);

  ronda = computed(() => this.rondas()[this.indice()]);
  esUltima = computed(() => this.indice() === this.rondas().length - 1);
  total = computed(() => (this.ronda().correctas ?? []).length);
  completa = computed(() => this.encontradas().length === this.total());

  escuchar(texto: string) {
    this.voz.hablar(texto);
  }

  tocar(palabra: string) {
    if (this.completa() || this.encontradas().includes(palabra)) {
      return;
    }
    this.intentos++;
    if ((this.ronda().correctas ?? []).includes(palabra)) {
      this.encontradas.update((lista) => [...lista, palabra]);
      this.equivocada.set('');
      this.mensaje.set(this.completa() ? '¡Encontraste todas!' : '¡Bien! Busca otra.');
    } else {
      this.errores++;
      this.equivocada.set(palabra);
      this.mensaje.set('Esa no. ¡Sigue buscando!');
    }
  }

  siguiente() {
    if (this.esUltima()) {
      this.terminar.emit({ intentos: this.intentos, errores: this.errores });
      return;
    }
    this.indice.update((valor) => valor + 1);
    this.encontradas.set([]);
    this.equivocada.set('');
    this.mensaje.set('Busca las palabras y tócalas.');
  }
}
