import { inject } from '@angular/core';
import { CanActivateChildFn, Router } from '@angular/router';
import { Auth } from '../services/auth';

export const rolGuard: CanActivateChildFn = (ruta) => {
  const auth = inject(Auth);
  const router = inject(Router);

  const rolesPermitidos: string[] | undefined = ruta.data['roles'];
  const rol = auth.obtenerRol();

  if (!rolesPermitidos || (rol && rolesPermitidos.includes(rol))) {
    return true;
  }

  return router.createUrlTree([rutaDeInicio(rol)]);
};

function rutaDeInicio(rol: string | null) {
  if (rol === 'familia') {
    return '/mis-ninos';
  }
  if (rol === 'admin') {
    return '/admin/cuentas';
  }
  if (rol === 'docente' || rol === 'terapeuta') {
    return '/ninos-asignados';
  }
  return '/login';
}
