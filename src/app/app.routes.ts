import { Routes } from '@angular/router';
import { Login } from './Pages/auth/login/login';
import { SignUp } from './Pages/auth/sign-up/sign-up';
import { Dashboard } from './Pages/dashboard/dashboard';

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'signup', component: SignUp },
  { path: 'dashboard', component: Dashboard },
];
