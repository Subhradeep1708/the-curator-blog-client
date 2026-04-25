import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';
import { catchError, switchMap, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
	const authService = inject(AuthService);

	const accessToken = authService.getToken();

	let authReq = request;

	// 🚫 Do NOT attach token to refresh call
	if (accessToken && !request.url.includes('/refresh')) {
		authReq = request.clone({
			setHeaders: {
				Authorization: `Bearer ${accessToken}`,
			},
		});
	}

	return next(authReq).pipe(
		catchError((error: HttpErrorResponse) => {
			console.log('Interceptor caught error:', error.status);

			if (error.status === 401 && !request.url.includes('/refresh')) {
				console.log('🔥 Triggering refresh flow');

				return authService.refreshToken().pipe(
					switchMap((res: any) => {
						console.log('FULL REFRESH RESPONSE:', res);

						const newAccessToken = res.payload.accessToken;
						const newRefreshToken = res.payload.refreshToken;
						console.log('New Access Token:', newAccessToken);
						console.log('New Refresh Token:', newRefreshToken);

						authService.setTokens(newAccessToken, newRefreshToken);

						// localStorage.setItem('AccessToken', newAccessToken);
						// localStorage.setItem('RefreshToken', newRefreshToken);

						const newReq = request.clone({
							setHeaders: {
								Authorization: `Bearer ${newAccessToken}`,
							},
						});

						console.log('🔁 Retrying original request...');

						return next(newReq);
					}),
					catchError((refreshError) => {
						// localStorage.clear();
						console.log('Interceptor Error', refreshError);

						authService.logout();
						// window.location.href = '/';
						return throwError(() => refreshError);
					}),
				);
			}

			return throwError(() => error);
		}),
	);
};
