// src/app/core/auth.guard.ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from './auth';

export const authGuard: CanActivateFn = (_route, state) => {
  const auth = inject(Auth);
  const router = inject(Router);

  if (auth.isLoggedIn()) {
    return true;
  }

  // Prevent open redirects by only allowing relative paths
  const safeReturnUrl = state.url.startsWith('/') ? state.url : '/dashboard';

  return router.createUrlTree(['/login'], {
    queryParams: { returnUrl: safeReturnUrl },
  });
};