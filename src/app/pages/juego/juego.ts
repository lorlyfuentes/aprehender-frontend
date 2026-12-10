import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Juego as JuegoDatos, JuegosService } from '../../services/juegos';
import { Nicoo } from '../../components/nicoo/nicoo';

@Component({
  imports: [RouterLink, Nicoo],
  selector: 'app-juego',
  styleUrl: './juego.css',
  templateUrl: './juego.html',
})
export class Juego implements OnInit {
  juego = signal<JuegoDatos | null>(null);
  error = signal('');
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
}
