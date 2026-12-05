import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthApi } from '../services/auth-api';

export const rolGuard: CanActivateFn = (route) => {
  const auth = inject(AuthApi);
  const router = inject(Router);

  // Los roles permitidos se escriben en la ruta: data: { roles: [...] }
  const roles = (route.data?.['roles'] as string[]) ?? [];

  if (auth.tieneRol(...roles)) {
    return true;
  }

  // Por ahora redirige a /login hasta que creemos /sin-permiso en el siguiente paso
    return router.createUrlTree(['/sin-permiso']);

};
