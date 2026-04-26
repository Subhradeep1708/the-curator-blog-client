import { Injectable } from '@angular/core';
import { Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../Services/auth.service';

@Injectable({
	providedIn: 'root',
})
export class NoAuthGuard implements CanActivate {
	constructor(
		private authService: AuthService,
		private router: Router,
	) {}

	canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
		if (!this.authService.isLoggedIn()) {
			return true;
		}

		// Redirect logged-in users away from auth pages to dashboard
		console.warn('Logged-in user tried to access auth page - redirecting to dashboard');
		this.router.navigate(['/dashboard']);
		return false;
	}
}
