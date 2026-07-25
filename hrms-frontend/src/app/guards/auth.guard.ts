import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    const userRole = authService.getRole(); // Récupère le rôle du localStorage
    
    // Si la route demande un rôle spécifique, vérifie-le
    const expectedRole = route.data['role'];
    if (expectedRole && userRole !== expectedRole) {
      router.navigate(['/unauthorized']); // Page d'erreur 403
      return false;
    }
    
    return true;
  }

  router.navigate(['/login']);
  return false;
};