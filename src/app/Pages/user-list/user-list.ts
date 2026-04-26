import { ChangeDetectorRef, Component, inject, OnChanges, OnInit } from '@angular/core';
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

	// ngOnInit() {
	// 		this.initializeCategories();
	// 		this.fetchBookmarkedPosts();
	// 		this.fetchPosts();
	// 		this.searchTerm.valueChanges
	// 			.pipe(
	// 				debounceTime(100),
	// 				distinctUntilChanged(),
	// 				map((value) => value ?? ''),
	// 				filter((value) => value.length === 0 || value.length >= 2),
	// 				tap(() => {
	// 					this.pageNumber = 1;
	// 					this.first = 0;
	// 					this.loading = true;
	// 				}),

	// 				switchMap((search) =>
	// 					this.postService.getPosts(
	// 						this.pageNumber,
	// 						this.pageSize,
	// 						this.selectedCategory,
	// 						search,
	// 					),
	// 				),
	// 			)
	// 			.subscribe({
	// 				next: (res) => {
	// 					this.posts = [...res.payload.data];
	// 					this.totalCount = res.payload.totalCount;
	// 					this.loading = false;
	// 				},
	// 				error: (err) => {
	// 					console.error(err);
	// 					this.loading = false;
	// 				},
	// 			});
	// 	}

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
