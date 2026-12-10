import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { NinoSinAsignar, NinosService } from '../../services/ninos';
import { Profesional, UsuariosService } from '../../services/usuarios';
import { MenuAdmin } from '../../components/menu-admin/menu-admin';

@Component({
  imports: [MenuAdmin],
  selector: 'app-admin-asignar',
  styleUrl: './admin-asignar.css',
  templateUrl: './admin-asignar.html',
})
export class AdminAsignar implements OnInit {
  ninos = signal<NinoSinAsignar[]>([]);
  profesionales = signal<Profesional[]>([]);
  cargando = signal(true);
  error = signal('');
  mensaje = signal('');
  private ninosService = inject(NinosService);
  private usuariosService = inject(UsuariosService);

  docentes = computed(() => this.profesionales().filter((persona) => persona.rol === 'docente'));
  terapeutas = computed(() =>
    this.profesionales().filter((persona) => persona.rol === 'terapeuta'),
  );

  nombreGrado: Record<string, string> = {
    transicion: 'Transición',
    primero: 'Primero',
    segundo: 'Segundo',
    tercero: 'Tercero',
    cuarto: 'Cuarto',
    quinto: 'Quinto',
  };

  ngOnInit() {
    this.usuariosService.listarProfesionales().subscribe({
      next: (respuesta) => {
        this.profesionales.set(respuesta.profesionales);
      },
      error: (respuesta) => {
        this.error.set(
          respuesta.error?.mensaje ?? 'No se pudieron cargar los docentes y terapeutas.',
        );
      },
    });

    this.ninosService.listarSinAsignar().subscribe({
      next: (respuesta) => {
        this.ninos.set(respuesta.ninos);
        this.cargando.set(false);
      },
      error: (respuesta) => {
        this.error.set(respuesta.error?.mensaje ?? 'No se pudieron cargar los niños.');
        this.cargando.set(false);
      },
    });
  }

  asignar(nino: NinoSinAsignar, docenteId: string, terapeutaId: string) {
    this.error.set('');
    this.mensaje.set('');
    if (!docenteId || !terapeutaId) {
      this.error.set('Elige un docente y un terapeuta.');
      return;
    }
    this.ninosService.asignar(nino.id, docenteId, terapeutaId).subscribe({
      next: () => {
        this.ninos.update((lista) => lista.filter((item) => item.id !== nino.id));
        this.mensaje.set(`Docente y terapeuta asignados a ${nino.nombres}.`);
      },
      error: (respuesta) => {
        this.error.set(
          respuesta.error?.errores?.[0]?.msg ??
            respuesta.error?.mensaje ??
            'No se pudo hacer la asignación.',
        );
      },
    });
  }
}
