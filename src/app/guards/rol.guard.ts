import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthApi } from '../services/auth-api';

export const rolGuard = (rolesPermitidos: string[]): CanActivateFn => {
  return () => {
    const auth = inject(AuthApi);
    const router = inject(Router);
    const rol = auth.obtenerRol();

    if (rol && rolesPermitidos.includes(rol)) {
      return true;
    }

    alert('Acceso denegado: esta sección es exclusiva para Administrador.');
    return router.createUrlTree(['/login']);
  };
};
