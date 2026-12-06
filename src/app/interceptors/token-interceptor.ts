import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Auth } from '../services/auth';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(Auth).obtenerToken();

  if (!token) {
    return next(req);
  }

  const peticionConToken = req.clone({
    setHeaders: { Authorization: `Bearer ${token}` },
  });

  return next(peticionConToken);
};

