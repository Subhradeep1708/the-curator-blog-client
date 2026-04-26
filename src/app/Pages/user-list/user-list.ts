import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { UserService } from '../../Services/user.service';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, switchMap, tap } from 'rxjs';
import { User } from '../../Models/PostInterface';

@Component({
	selector: 'app-user-list',
	imports: [CommonModule, ReactiveFormsModule],
	templateUrl: './user-list.html',
	styleUrl: './user-list.css',
})
export class UserList implements OnInit {
	users: User[] = [];

	searchTerm = new FormControl('');

	constructor(
		private userService: UserService,
		private cdr: ChangeDetectorRef,
	) {}
	ngOnInit() {
		this.fetchAllUsers();

		// Debounced search with minimum 2 characters or empty to reset
		this.searchTerm.valueChanges
			.pipe(
				debounceTime(300),
				distinctUntilChanged(),
				tap((search) => {
					console.log('Search term:', search);
				}),
				switchMap((search) => this.userService.getAllUsers(search || '')),
			)
			.subscribe({
				next: (res) => {
					console.log('Search results:', res);
					this.users = [...res.payload];
					this.cdr.detectChanges();
				},
				error: (err) => {
					console.error('Search error:', err);
				},
			});
	}

	fetchAllUsers() {
		this.userService.getAllUsers().subscribe({
			next: (res: any) => {
				console.log('Initial users response:', res);
				this.users = [...(res.payload || [])];
				this.cdr.detectChanges();
			},
			error: (err) => {
				console.error('Failed to fetch users:', err);
			},
		});
	}
}
