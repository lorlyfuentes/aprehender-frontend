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
import { rolGuard } from './guards/rol-guard';

const FAMILIA = ['familia'];
const PROFESIONALES = ['docente', 'terapeuta'];
const FAMILIA_Y_PROFESIONALES = ['familia', 'docente', 'terapeuta'];
const DOCENTE = ['docente'];
const ADMIN = ['admin'];

export const routes: Routes = [
  { path: '', component: Bienvenida, pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'registro', component: Registro },
  {
    path: '',
    component: Marco,
    canActivate: [authGuard],
    canActivateChild: [rolGuard],
    children: [
      { path: 'mis-ninos', component: MisNinos, data: { roles: FAMILIA } },
      { path: 'mis-datos', component: MisDatos, data: { roles: FAMILIA } },
      { path: 'registrar-nino', component: RegistrarNino, data: { roles: FAMILIA } },
      { path: 'pagar-plan', component: PagarPlan, data: { roles: FAMILIA } },
      { path: 'mis-informes', component: MisInformes, data: { roles: FAMILIA } },
      { path: 'ninos/:ninoId/semanas', component: Semanas, data: { roles: FAMILIA } },
      { path: 'ninos/:ninoId/juegos/:juegoId', component: Juego, data: { roles: FAMILIA } },
      { path: 'ninos/:ninoId/ficha', component: FichaNino, data: { roles: PROFESIONALES } },
      { path: 'ninos/:ninoId/plan/nuevo', component: FormularioPlan, data: { roles: PROFESIONALES } },
      { path: 'ninos/:ninoId/plan/editar', component: FormularioPlan, data: { modo: 'editar', roles: PROFESIONALES } },
      { path: 'ninos/:ninoId/sesiones/nueva', component: FormularioSesion, data: { roles: PROFESIONALES } },
      { path: 'ninos/:ninoId/progreso/nuevo', component: FormularioProgreso, data: { roles: PROFESIONALES } },
      { path: 'ninos/:ninoId/informes/nuevo', component: FormularioInforme, data: { roles: PROFESIONALES } },
      {
        path: 'ninos/:ninoId/informes/:informeId',
        component: VerInforme,
        data: { roles: FAMILIA_Y_PROFESIONALES },
      },
      { path: 'ninos-asignados', component: NinosAsignados, data: { roles: PROFESIONALES } },
      { path: 'admin/cuentas', component: AdminCuentas, data: { roles: ADMIN } },
      { path: 'admin/asignar', component: AdminAsignar, data: { roles: ADMIN } },
      { path: 'admin/pagos', component: AdminPagos, data: { roles: ADMIN } },
      { path: 'ejercicios', component: Ejercicios },
      { path: 'ejercicios/nuevo', component: FormularioEjercicio, data: { roles: DOCENTE } },
      { path: 'ejercicios/:id/editar', component: FormularioEjercicio, data: { roles: DOCENTE } },
      { path: 'ejercicios/:id', component: DetalleEjercicio },
    ],
  },
  { path: '**', component: NoEncontrada },
];
