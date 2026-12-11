import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PagoPendiente, PagosService } from '../../services/pagos';

@Component({
  imports: [DatePipe, FormsModule],
  selector: 'app-admin-pagos',
  styleUrl: './admin-pagos.css',
  templateUrl: './admin-pagos.html',
})
export class AdminPagos implements OnInit {
  pagos = signal<PagoPendiente[]>([]);
  cargando = signal(true);
  error = signal('');
  mensaje = signal('');
  rechazandoId = signal('');
  errorRechazo = signal('');
  motivoRechazo = '';
  private pagosService = inject(PagosService);

  nombreMedio: Record<string, string> = {
    bre_b: 'Bre-B',
    transferencia: 'Transferencia bancaria',
    consignacion: 'Consignación',
  };

  ngOnInit() {
    this.pagosService.listarPendientes().subscribe({
      next: (respuesta) => {
        this.pagos.set(respuesta.pagos);
        this.cargando.set(false);
      },
      error: (respuesta) => {
        this.error.set(respuesta.error?.mensaje ?? 'No se pudieron cargar los pagos.');
        this.cargando.set(false);
      },
    });
  }

  aprobar(pago: PagoPendiente) {
    this.error.set('');
    this.mensaje.set('');
    this.pagosService.aprobar(pago._id).subscribe({
      next: () => {
        this.quitar(pago._id);
        this.mensaje.set(`Pago de ${pago.familia?.nombre ?? 'la familia'} aprobado. Su plan quedó activo.`);
      },
      error: (respuesta) => {
        this.error.set(respuesta.error?.mensaje ?? 'No se pudo aprobar el pago.');
      },
    });
  }

  empezarRechazo(pago: PagoPendiente) {
    this.rechazandoId.set(pago._id);
    this.motivoRechazo = '';
    this.errorRechazo.set('');
  }

  cancelarRechazo() {
    this.rechazandoId.set('');
    this.motivoRechazo = '';
    this.errorRechazo.set('');
  }

  confirmarRechazo(pago: PagoPendiente) {
    this.mensaje.set('');
    const motivo = this.motivoRechazo.trim();

    if (!motivo) {
      this.errorRechazo.set('Escribe el motivo del rechazo.');
      return;
    }

    this.pagosService.rechazar(pago._id, motivo).subscribe({
      next: () => {
        this.quitar(pago._id);
        this.cancelarRechazo();
        this.mensaje.set(`Pago de ${pago.familia?.nombre ?? 'la familia'} rechazado.`);
      },
      error: (respuesta) => {
        this.errorRechazo.set(respuesta.error?.mensaje ?? 'No se pudo rechazar el pago.');
      },
    });
  }

  formatoPesos(monto: number) {
    return monto.toLocaleString('es-CO');
  }

  private quitar(id: string) {
    this.pagos.update((lista) => lista.filter((item) => item._id !== id));
  }
}
