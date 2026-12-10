import { Component, computed, inject, input, output, signal } from '@angular/core';
import { Ronda } from '../../services/juegos';
import { VozService } from '../../services/voz';
import { Nicoo } from '../nicoo/nicoo';

@Component({
  imports: [Nicoo],
  selector: 'app-juego-armar',
  styleUrl: './juego-armar.css',
  templateUrl: './juego-armar.html',
})
export class JuegoArmar {
  rondas = input.required<Ronda[]>();
  terminar = output<{ intentos: number; errores: number }>();

  indice = signal(0);
  formada = signal<string[]>([]);
  usadas = signal<number[]>([]);
  equivocada = signal(-1);
  mensaje = signal('Toca las letras en orden.');
  private intentos = 0;
  private errores = 0;
  private voz = inject(VozService);

  ronda = computed(() => this.rondas()[this.indice()]);
  esUltima = computed(() => this.indice() === this.rondas().length - 1);
  letrasPalabra = computed(() => [...(this.ronda().correcta ?? '')]);
  fichas = computed(() => mezclar([...this.letrasPalabra(), ...(this.ronda().extra ?? [])]));
  completa = computed(() => this.formada().length === this.letrasPalabra().length);

  escuchar(texto: string) {
    this.voz.hablar(texto);
  }

  tocar(letra: string, posicion: number) {
    if (this.completa() || this.usadas().includes(posicion)) {
      return;
    }
    this.intentos++;
    const letraQueSigue = this.letrasPalabra()[this.formada().length];
    if (letra === letraQueSigue) {
      this.formada.update((lista) => [...lista, letra]);
      this.usadas.update((lista) => [...lista, posicion]);
      this.equivocada.set(-1);
      this.mensaje.set(this.completa() ? '¡Armaste la palabra!' : '¡Bien! Sigue.');
    } else {
      this.errores++;
      this.equivocada.set(posicion);
      this.mensaje.set('Esa letra no va ahí. ¡Prueba otra!');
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
    this.mensaje.set('Toca las letras en orden.');
  }
}

function mezclar(letras: string[]) {
  return [...letras].sort(() => Math.random() - 0.5);
}
