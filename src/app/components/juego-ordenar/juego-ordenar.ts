import { Component, computed, inject, input, output, signal } from '@angular/core';
import { Ronda } from '../../services/juegos';
import { VozService } from '../../services/voz';
import { Nicoo } from '../nicoo/nicoo';

@Component({
  imports: [Nicoo],
  selector: 'app-juego-ordenar',
  styleUrl: './juego-ordenar.css',
  templateUrl: './juego-ordenar.html',
})
export class JuegoOrdenar {
  rondas = input.required<Ronda[]>();
  terminar = output<{ intentos: number; errores: number }>();

  indice = signal(0);
  formada = signal<string[]>([]);
  usadas = signal<number[]>([]);
  equivocada = signal(-1);
  mensaje = signal('Escucha y toca las palabras en orden.');
  private intentos = 0;
  private errores = 0;
  private voz = inject(VozService);

  ronda = computed(() => this.rondas()[this.indice()]);
  esUltima = computed(() => this.indice() === this.rondas().length - 1);
  palabrasOracion = computed(() => (this.ronda().correcta ?? '').split(' '));
  fichas = computed(() => mezclar(this.palabrasOracion()));
  completa = computed(() => this.formada().length === this.palabrasOracion().length);

  escuchar(texto: string) {
    this.voz.hablar(texto);
  }

  tocar(palabra: string, posicion: number) {
    if (this.completa() || this.usadas().includes(posicion)) {
      return;
    }
    this.intentos++;
    const palabraQueSigue = this.palabrasOracion()[this.formada().length];
    if (palabra === palabraQueSigue) {
      this.formada.update((lista) => [...lista, palabra]);
      this.usadas.update((lista) => [...lista, posicion]);
      this.equivocada.set(-1);
      this.mensaje.set(this.completa() ? '¡Ordenaste la oración!' : '¡Bien! Sigue.');
    } else {
      this.errores++;
      this.equivocada.set(posicion);
      this.mensaje.set('Esa palabra no va ahí. Escucha otra vez.');
    }
  }

  siguiente() {
    if (this.esUltima()) {
      this.terminar.emit({ intentos: this.intentos, errores: this.errores });
      return;
    }
    this.indice.update((valor) => valor + 1);
    this.formada.set([]);
    this.usadas.set([]);
    this.equivocada.set(-1);
    this.mensaje.set('Escucha y toca las palabras en orden.');
  }
}

function mezclar(palabras: string[]) {
  return [...palabras].sort(() => Math.random() - 0.5);
}
