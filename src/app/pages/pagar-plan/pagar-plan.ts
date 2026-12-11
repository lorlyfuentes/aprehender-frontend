import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PagosService } from '../../services/pagos';

@Component({
  selector: 'app-pagar-plan',
  imports: [FormsModule, RouterLink],
  templateUrl: './pagar-plan.html',
  styleUrl: './pagar-plan.css',
})
export class PagarPlan {
  private pagos = inject(PagosService);

  enviado = signal(false);
  enviando = signal(false);
  error = signal('');
  montoReportado = signal('');

  medioPago = '';
  referencia = '';
  fechaPago = '';

  hoy = this.fechaDeHoy();

  mediosPago = [
    { valor: 'bre_b', texto: 'Bre-B' },
    { valor: 'transferencia', texto: 'Transferencia bancaria' },
    { valor: 'consignacion', texto: 'Consignación' },
  ];

  reportar() {
    this.error.set('');
    this.enviando.set(true);

    this.pagos
      .reportar({
        medioPago: this.medioPago,
        referencia: this.referencia,
        fechaPago: this.fechaPago,
      })
      .subscribe({
        next: (respuesta) => {
          this.montoReportado.set(respuesta.monto?.toLocaleString('es-CO') ?? '');
          this.enviando.set(false);
          this.enviado.set(true);
        },
        error: (err: HttpErrorResponse) => {
          this.error.set(
            err.error?.errores?.[0]?.msg ??
              err.error?.mensaje ??
              'No pudimos enviar tu pago. Revisa los datos e intenta de nuevo.',
          );
          this.enviando.set(false);
        },
      });
  }

  private fechaDeHoy() {
    const hoy = new Date();
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const dia = String(hoy.getDate()).padStart(2, '0');
    return `${hoy.getFullYear()}-${mes}-${dia}`;
  }
}
