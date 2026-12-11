import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Acudiente, AcudientesService } from '../../services/acudientes';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-mis-datos',
  styleUrl: './mis-datos.css',
  templateUrl: './mis-datos.html',
})
export class MisDatos implements OnInit {
  acudiente = signal<Acudiente | null>(null);
  cargando = signal(true);
  error = signal('');
  mensaje = signal('');
  private acudientesService = inject(AcudientesService);

  tipoDocumento = '';
  numeroDocumento = '';
  nombres = '';
  apellidos = '';
  parentesco = '';
  celular = '';
  ciudad = '';
  esRepresentanteLegal = false;
  aceptaAutorizacion = false;

  tiposDocumento = [
    { valor: 'cedula_ciudadania', texto: 'Cédula de ciudadanía' },
    { valor: 'cedula_extranjeria', texto: 'Cédula de extranjería' },
    { valor: 'pasaporte', texto: 'Pasaporte' },
    { valor: 'otro', texto: 'Otro' },
  ];

  parentescos = [
    { valor: 'madre', texto: 'Madre' },
    { valor: 'padre', texto: 'Padre' },
    { valor: 'abuela', texto: 'Abuela' },
    { valor: 'abuelo', texto: 'Abuelo' },
    { valor: 'tia', texto: 'Tía' },
    { valor: 'tio', texto: 'Tío' },
    { valor: 'hermana', texto: 'Hermana' },
    { valor: 'hermano', texto: 'Hermano' },
    { valor: 'madrastra', texto: 'Madrastra' },
    { valor: 'padrastro', texto: 'Padrastro' },
    { valor: 'madrina', texto: 'Madrina' },
    { valor: 'padrino', texto: 'Padrino' },
    { valor: 'tutor_legal', texto: 'Tutor(a) legal' },
    { valor: 'otro', texto: 'Otro' },
  ];

  ngOnInit() {
    this.cargar();
  }

  textoDe(lista: { valor: string; texto: string }[], valor: string) {
    return lista.find((opcion) => opcion.valor === valor)?.texto ?? valor;
  }

  cargar() {
    this.acudientesService.obtenerMio().subscribe({
      next: (respuesta) => {
        this.acudiente.set(respuesta.acudiente);
        this.cargando.set(false);
      },
      error: (respuesta) => {
        if (respuesta.status !== 404) {
          this.error.set(respuesta.error?.mensaje ?? 'No se pudieron cargar tus datos.');
        }
        this.cargando.set(false);
      },
    });
  }

  guardar() {
    this.error.set('');
    this.mensaje.set('');
    this.acudientesService
      .guardar({
        tipoDocumento: this.tipoDocumento,
        numeroDocumento: this.numeroDocumento,
        nombres: this.nombres,
        apellidos: this.apellidos,
        parentesco: this.parentesco,
        celular: this.celular,
        ciudad: this.ciudad,
        esRepresentanteLegal: this.esRepresentanteLegal,
        aceptaAutorizacion: this.aceptaAutorizacion,
      })
      .subscribe({
        next: () => {
          this.mensaje.set('¡Tus datos quedaron guardados!');
          this.cargar();
        },
        error: (respuesta) => {
          if (respuesta.status === 0) {
            this.error.set('No hay conexión con el servidor. Intenta más tarde.');
            return;
          }
          this.error.set(
            respuesta.error?.errores?.[0]?.msg ??
              respuesta.error?.mensaje ??
              'No se pudieron guardar tus datos.',
          );
        },
      });
  }
}
