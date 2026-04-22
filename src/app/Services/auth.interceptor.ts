import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';
import { catchError, switchMap, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const authService = inject(AuthService);

  const accessToken = localStorage.getItem('AccessToken');

  let authReq = request;

  if (accessToken) {
    authReq = request.clone({
      setHeaders: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
  }

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        return authService.refreshToken().pipe(
          switchMap((res: any) => {
            const newAccessToken = res.payload.accessToken;
            const newRefreshToken = res.payload.refreshToken;
            console.log('Interceptor hit');
            console.log('Token:', accessToken);
            console.log('New ACCToken:', newAccessToken);
            console.log('New RefToken:', newRefreshToken);
            localStorage.setItem('AccessToken', newAccessToken);
            localStorage.setItem('RefreshToken', newRefreshToken);

            const newReq = request.clone({
              setHeaders: {
                Authorization: `Bearer ${newAccessToken}`,
              },
            });

            return next(newReq);
          }),
          catchError((refreshError) => {
            localStorage.clear();
            window.location.href = '/login';
            return throwError(() => refreshError);
          }),
        );
      }

      return throwError(() => error);
    }),
  );
};
