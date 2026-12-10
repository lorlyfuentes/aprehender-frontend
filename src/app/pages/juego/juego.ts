import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Juego as JuegoDatos, JuegosService } from '../../services/juegos';
import { Nicoo } from '../../components/nicoo/nicoo';
import { JuegoOpciones } from '../../components/juego-opciones/juego-opciones';
import { JuegoCuaderno } from '../../components/juego-cuaderno/juego-cuaderno';
import { JuegoGrid } from '../../components/juego-grid/juego-grid';
import { JuegoArmar } from '../../components/juego-armar/juego-armar';
import { JuegoOrdenar } from '../../components/juego-ordenar/juego-ordenar';

@Component({
  imports: [RouterLink, Nicoo, JuegoOpciones, JuegoCuaderno, JuegoGrid, JuegoArmar, JuegoOrdenar],
  selector: 'app-juego',
  styleUrl: './juego.css',
  templateUrl: './juego.html',
})
export class Juego implements OnInit {
  juego = signal<JuegoDatos | null>(null);
  error = signal('');
  terminado = signal(false);
  avisoGuardado = signal('');
  ninoId = '';
  private ruta = inject(ActivatedRoute);
  private juegosService = inject(JuegosService);

  ngOnInit() {
    this.ninoId = this.ruta.snapshot.paramMap.get('ninoId') ?? '';
    const juegoId = this.ruta.snapshot.paramMap.get('juegoId') ?? '';
    this.juegosService.obtener(juegoId).subscribe({
      next: (respuesta) => {
        this.juego.set(respuesta.juego);
      },
      error: (respuesta) => {
        this.error.set(respuesta.error?.mensaje ?? 'No se pudo cargar el juego.');
      },
    });
  }

  alTerminar(resultado: { intentos: number; errores: number }) {
    this.terminado.set(true);
    const datos = this.juego();
    if (!datos) {
      return;
    }
    this.juegosService
      .guardarResultado(datos._id, {
        ninoId: this.ninoId,
        intentos: resultado.intentos,
        errores: resultado.errores,
      })
      .subscribe({
        error: () => {
          this.avisoGuardado.set('No pudimos guardar tu resultado esta vez.');
        },
      });
  }
}
