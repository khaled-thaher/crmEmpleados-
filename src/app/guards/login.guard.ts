import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const loginGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  let token = localStorage.getItem('token')
  if (!token) {
    //que debo hacer para que no se quede bloqueado en blanco
    router.navigate(['/login']);
    return false;
  }

  return true;
};
