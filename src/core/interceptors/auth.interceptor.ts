import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { PoNotificationService } from '@po-ui/ng-components';
import { catchError, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');
  const router = inject(Router);
  const poNotification = inject(PoNotificationService);

  let authReq = req;

  if (token) {
    authReq = authReq.clone({
      headers: authReq.headers.set('Authorization', `Bearer ${token}`)
    });
  }

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        poNotification.error('Sessão expirada. Por favor, faça login novamente.');
        localStorage.clear();
        router.navigate(['/login']);
      }

      else if (error.status === 403) {
        poNotification.warning({message: 'Você não tem permissão para acessar este recurso.', duration: 3000});
      }

      else if (error.status === 0) {
        poNotification.error('Não foi possível conectar ao servidor da fazenda.');
      }

      return throwError(() => error);
    })
  );
};
