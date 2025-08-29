import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { TokenService } from '../services/token.service';

export function roleGuard(allowedRoles: string[]): CanActivateFn {
  return () => {
    console.log('entro a guard role');
    const token = inject(TokenService);
    const router = inject(Router);
    if (token.canAccess(allowedRoles)) {
      console.log('entro');
      return true;
    }
    console.log('no entro');
    router.navigate(['/not-found']);
    return false;
  };
}
