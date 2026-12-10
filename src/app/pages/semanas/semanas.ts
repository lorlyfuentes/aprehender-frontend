import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Juego, JuegosService } from '../../services/juegos';
import { Nicoo } from '../../components/nicoo/nicoo';

@Component({
  imports: [RouterLink, Nicoo],
  selector: 'app-semanas',
  styleUrl: './semanas.css',
  templateUrl: './semanas.html',
})
export class Semanas implements OnInit {
  nivel = signal('');
  semanaActual = signal(0);
  juegos = signal<Juego[]>([]);
  cargando = signal(true);
  error = signal('');
  ninoId = '';
  private ruta = inject(ActivatedRoute);
  private juegosService = inject(JuegosService);

  semanas = computed(() => {
    const numeros = [...new Set(this.juegos().map((juego) => juego.semana))].sort((a, b) => a - b);
    return numeros.map((numero) => ({
      numero,
      juegos: this.juegos().filter((juego) => juego.semana === numero),
    }));
  });

  ngOnInit() {
    this.ninoId = this.ruta.snapshot.paramMap.get('ninoId') ?? '';
    this.juegosService.listarPorNino(this.ninoId).subscribe({
      next: (respuesta) => {
        this.nivel.set(respuesta.nivel);
        this.semanaActual.set(respuesta.semanaActual);
        this.juegos.set(respuesta.juegos);
        this.cargando.set(false);
      },
      error: (respuesta) => {
        if (respuesta.status === 404) {
          this.error.set('Todavía no tienes semanas de juego. Pídele a un adulto que te ayude.');
        } else {
          this.error.set(respuesta.error?.mensaje ?? 'No se pudieron cargar las semanas.');
        }
        this.cargando.set(false);
      },
    });
  }
}
