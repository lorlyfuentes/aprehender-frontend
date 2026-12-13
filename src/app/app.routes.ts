import { Routes } from '@angular/router';
import { Bienvenida } from './pages/bienvenida/bienvenida';
import { Login } from './pages/login/login';
import { Registro } from './pages/registro/registro';
import { Ejercicios } from './pages/ejercicios/ejercicios';
import { DetalleEjercicio } from './pages/detalle-ejercicio/detalle-ejercicio';
import { FormularioEjercicio } from './pages/formulario-ejercicio/formulario-ejercicio';
import { MisNinos } from './pages/mis-ninos/mis-ninos';
import { Semanas } from './pages/semanas/semanas';
import { Juego } from './pages/juego/juego';
import { AdminCuentas } from './pages/admin-cuentas/admin-cuentas';
import { AdminAsignar } from './pages/admin-asignar/admin-asignar';
import { AdminPagos } from './pages/admin-pagos/admin-pagos';
import { NinosAsignados } from './pages/ninos-asignados/ninos-asignados';
import { FichaNino } from './pages/ficha-nino/ficha-nino';
import { FormularioPlan } from './pages/formulario-plan/formulario-plan';
import { FormularioSesion } from './pages/formulario-sesion/formulario-sesion';
import { FormularioProgreso } from './pages/formulario-progreso/formulario-progreso';
import { FormularioInforme } from './pages/formulario-informe/formulario-informe';
import { VerInforme } from './pages/ver-informe/ver-informe';
import { MisDatos } from './pages/mis-datos/mis-datos';
import { RegistrarNino } from './pages/registrar-nino/registrar-nino';
import { PagarPlan } from './pages/pagar-plan/pagar-plan';
import { MisInformes } from './pages/mis-informes/mis-informes';
import { NoEncontrada } from './pages/no-encontrada/no-encontrada';
import { Marco } from './components/marco/marco';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', component: Bienvenida, pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'registro', component: Registro },
  {
    path: '',
    component: Marco,
    canActivate: [authGuard],
    children: [
      { path: 'mis-ninos', component: MisNinos },
      { path: 'mis-datos', component: MisDatos },
      { path: 'registrar-nino', component: RegistrarNino },
      { path: 'pagar-plan', component: PagarPlan },
      { path: 'mis-informes', component: MisInformes },
      { path: 'ninos/:ninoId/semanas', component: Semanas },
      { path: 'ninos/:ninoId/juegos/:juegoId', component: Juego },
      { path: 'ninos/:ninoId/ficha', component: FichaNino },
      { path: 'ninos/:ninoId/plan/nuevo', component: FormularioPlan },
      { path: 'ninos/:ninoId/plan/editar', component: FormularioPlan, data: { modo: 'editar' } },
      { path: 'ninos/:ninoId/sesiones/nueva', component: FormularioSesion },
      { path: 'ninos/:ninoId/progreso/nuevo', component: FormularioProgreso },
      { path: 'ninos/:ninoId/informes/nuevo', component: FormularioInforme },
      { path: 'ninos/:ninoId/informes/:informeId', component: VerInforme },
      { path: 'ninos-asignados', component: NinosAsignados },
      { path: 'admin/cuentas', component: AdminCuentas },
      { path: 'admin/asignar', component: AdminAsignar },
      { path: 'admin/pagos', component: AdminPagos },
      { path: 'ejercicios', component: Ejercicios },
      { path: 'ejercicios/nuevo', component: FormularioEjercicio },
      { path: 'ejercicios/:id/editar', component: FormularioEjercicio },
      { path: 'ejercicios/:id', component: DetalleEjercicio },
    ],
  },
  { path: '**', component: NoEncontrada },
];
