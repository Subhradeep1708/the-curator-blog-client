import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { CreatePost } from '../../Components/create-post/create-post';
import { PostService } from '../../Services/post.service';
import { Post } from '../../Models/PostInterface';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { UpdatePost } from '../../Components/update-post/update-post';
import { DeletePost } from '../../Components/delete-post/delete-post';
import { CommonModule } from '@angular/common';
import { BlogCard } from '../../Components/blog-card/blog-card';
import { AuthService } from '../../Services/auth.service';
import { SelectModule } from 'primeng/select';
import { FormsModule } from '@angular/forms';
import { FloatLabel, FloatLabelModule } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';
import { SkeletonModule } from 'primeng/skeleton';

export interface Category {
	name: string;
	value: string;
}

@Component({
	selector: 'app-dashboard',
	imports: [
		CommonModule,
		BlogCard,
		PaginatorModule,
		UpdatePost,
		DeletePost,
		CreatePost,
		SelectModule,
		FormsModule,
		FloatLabel,
		InputTextModule,
		FloatLabelModule,
		SkeletonModule,
	],
	templateUrl: './dashboard.html',
	styleUrl: './dashboard.css',
})
export class Dashboard {
	private authService = inject(AuthService);
	user = this.authService.getCurrentUser();

	private postService = inject(PostService);
	private cdr = inject(ChangeDetectorRef);
	posts!: Post[];
	totalCount = 0;
	pageNumber = 1;
	pageSize = 5;
	loading = false;

	first: number = 0;
	rows: number = 5;

	categories: Category[] = [];
	selectedCategory: string = '';

	onPageChange(event: PaginatorState) {
		this.first = event.first ?? 0;
		this.rows = event.rows ?? 10;

		this.pageNumber = Math.floor(this.first / this.rows) + 1;
		this.pageSize = this.rows;

		this.fetchPosts();
	}

	ngOnInit() {
		this.initializeCategories();
		this.fetchPosts();
		// console.log(this.posts);
	}

	initializeCategories() {
		this.categories = [
			{ name: 'All Categories', value: '' },
			{ name: 'Technology', value: 'Tech' },
			{ name: 'Business', value: 'Business' },
			{ name: 'Innovation', value: 'Innovation' },
			{ name: 'Health', value: 'Health' },
			{ name: 'Education', value: 'Education' },
			{ name: 'Other', value: 'Other' },
		];
	}

	onCategoryChange() {
		this.pageNumber = 1;
		this.first = 0;
		this.fetchPosts();
	}

	fetchPosts() {
		this.loading = true;
		this.postService.getPosts(this.pageNumber, this.pageSize, this.selectedCategory).subscribe({
			next: (res) => {
				// console.log('API RESPONSE:', res.payload.data);

				this.posts = [...res.payload.data];
				this.totalCount = res.payload.totalCount;
				// console.log('POSTS AFTER SET:', this.posts);
				this.loading = false;
				this.cdr.detectChanges();
			},
			error: (err) => {
				console.error(err);
				this.loading = true;
			},
		});
	}

	trackById(index: number, item: any) {
		return item.id;
	}
}
