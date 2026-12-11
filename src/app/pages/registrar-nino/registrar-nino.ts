import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AcudientesService } from '../../services/acudientes';
import { NinosService } from '../../services/ninos';

type Estado = 'cargando' | 'sin-datos' | 'no-representante' | 'formulario' | 'registrado' | 'falla';

@Component({
  selector: 'app-registrar-nino',
  imports: [FormsModule, RouterLink],
  templateUrl: './registrar-nino.html',
  styleUrl: './registrar-nino.css',
})
export class RegistrarNino {
  private acudientes = inject(AcudientesService);
  private ninos = inject(NinosService);

  estado = signal<Estado>('cargando');
  error = signal('');
  enviando = signal(false);
  nombreRegistrado = signal('');

  tipoDocumento = '';
  numeroDocumento = '';
  nombres = '';
  apellidos = '';
  fechaNacimiento = '';
  grado = '';
  colegio = '';
  aceptaAutorizacion = false;

  hoy = this.fechaDeHoy();

  tiposDocumento = [
    { valor: 'registro_civil', texto: 'Registro civil' },
    { valor: 'tarjeta_identidad', texto: 'Tarjeta de identidad' },
    { valor: 'otro', texto: 'Otro' },
  ];

  grados = [
    { valor: 'transicion', texto: 'Transición' },
    { valor: 'primero', texto: 'Primero' },
    { valor: 'segundo', texto: 'Segundo' },
    { valor: 'tercero', texto: 'Tercero' },
    { valor: 'cuarto', texto: 'Cuarto' },
    { valor: 'quinto', texto: 'Quinto' },
  ];

  private parentescosRepresentante = ['madre', 'padre', 'tutor_legal'];

  constructor() {
    this.revisarAcudiente();
  }

  revisarAcudiente() {
    this.acudientes.obtenerMio().subscribe({
      next: (respuesta) => {
        const esRepresentante =
          this.parentescosRepresentante.includes(respuesta.acudiente.parentesco) &&
          respuesta.acudiente.autorizacion?.esRepresentanteLegal === true;
        this.estado.set(esRepresentante ? 'formulario' : 'no-representante');
      },
      error: (err: HttpErrorResponse) => {
        this.estado.set(err.status === 404 ? 'sin-datos' : 'falla');
      },
    });
  }

  registrar() {
    this.error.set('');

    if (!this.aceptaAutorizacion) {
      this.error.set('Para registrar al niño debes aceptar la autorización de datos.');
      return;
    }

    this.enviando.set(true);

    this.ninos
      .registrar({
        tipoDocumento: this.tipoDocumento,
        numeroDocumento: this.numeroDocumento,
        nombres: this.nombres,
        apellidos: this.apellidos,
        fechaNacimiento: this.fechaNacimiento,
        grado: this.grado,
        colegio: this.colegio,
        aceptaAutorizacion: this.aceptaAutorizacion,
      })
      .subscribe({
        next: () => {
          this.nombreRegistrado.set(this.nombres);
          this.enviando.set(false);
          this.estado.set('registrado');
        },
        error: (err: HttpErrorResponse) => {
          this.error.set(this.mensajeDeError(err));
          this.enviando.set(false);
        },
      });
  }

  registrarOtro() {
    this.tipoDocumento = '';
    this.numeroDocumento = '';
    this.nombres = '';
    this.apellidos = '';
    this.fechaNacimiento = '';
    this.grado = '';
    this.colegio = '';
    this.aceptaAutorizacion = false;
    this.error.set('');
    this.estado.set('formulario');
  }

  private mensajeDeError(err: HttpErrorResponse) {
    if (err.status === 409) {
      return 'Este documento ya está registrado.';
    }
    return (
      err.error?.errores?.[0]?.msg ??
      err.error?.mensaje ??
      'No pudimos registrar al niño. Revisa los datos e intenta de nuevo.'
    );
  }

  private fechaDeHoy() {
    const hoy = new Date();
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const dia = String(hoy.getDate()).padStart(2, '0');
    return `${hoy.getFullYear()}-${mes}-${dia}`;
  }
}
