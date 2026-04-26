import { Routes } from '@angular/router';
import { Login } from './Pages/auth/login/login';
import { SignUp } from './Pages/auth/sign-up/sign-up';
import { Dashboard } from './Pages/dashboard/dashboard';
import { UserList } from './Pages/user-list/user-list';
import { MainLayout } from './Layouts/main-layout/main-layout';
import { AuthLayout } from './Layouts/auth-layout/auth-layout';
import { UserPosts } from './Pages/user-posts/user-posts';
import { PostDetailPage } from './Pages/post-detail-page/post-detail-page';
import { BookmarkedPosts } from './Pages/bookmarked-posts/bookmarked-posts';
import { AuthGuard } from './Guards/auth.guard';
import { NoAuthGuard } from './Guards/no-auth.guard';

export const routes: Routes = [
	{
		path: '',
		component: AuthLayout,
		canActivate: [NoAuthGuard],
		children: [
			{ path: '', component: Login },
			{ path: 'signup', component: SignUp },
		],
	},
	{
		path: '',
		component: MainLayout,
		canActivate: [AuthGuard],
		children: [
			{ path: 'dashboard', component: Dashboard },
			{ path: 'users', component: UserList },
			{ path: 'user-posts', component: UserPosts },
			{ path: 'posts/:id', component: PostDetailPage },
			{ path: 'bookmark', component: BookmarkedPosts },
		],
	},
];
