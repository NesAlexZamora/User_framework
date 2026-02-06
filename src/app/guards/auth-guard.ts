import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/authService';

export const authGuard: CanActivateFn = (route, state) => {
  const service = inject(AuthService);
  const router = inject(Router);

  // 🔒 No autenticado
  if (!service.authenticated()) {
    router.navigate(['/login']);
    return false;
  }

  // ⏰ Token expirado
  if (isTokenExpired(service)) {
    service.logout();
    router.navigate(['/login']);
    return false;
  }

  // 🚫 Solo bloquear si la ruta requiere admin
  const requiresAdmin = route.routeConfig?.path?.includes('create')
                     || route.routeConfig?.path?.includes('edit');

  if (requiresAdmin && !service.isAdmin()) {
    router.navigate(['/forbidden']);
    return false;
  }

  return true;
};


const isTokenExpired = (service: AuthService): boolean => {
  const token = service.token;
  if (!token) return true;

  const payload = service.getPayload(token);
  if (!payload || !payload.exp) return true;

  const now = Date.now() / 1000;
  return now > payload.exp;
};
