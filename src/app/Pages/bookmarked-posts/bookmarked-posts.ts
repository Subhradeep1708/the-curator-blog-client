import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { PostService } from '../../Services/post.service';
import { AuthService } from '../../Services/auth.service';
import { Post } from '../../Models/PostInterface';
import { CommonModule } from '@angular/common';
import { BlogCard } from '../../Components/blog-card/blog-card';
import { SkeletonModule } from 'primeng/skeleton';

@Component({
	selector: 'app-bookmarked-posts',
	imports: [CommonModule, BlogCard, SkeletonModule],
	templateUrl: './bookmarked-posts.html',
	styleUrl: './bookmarked-posts.css',
})
export class BookmarkedPosts implements OnInit {
	private postService = inject(PostService);
	private authService = inject(AuthService);
	private cdr = inject(ChangeDetectorRef);

	user = this.authService.getCurrentUser();
	posts: Post[] = [];
	loading = false;

	ngOnInit() {
		if (!this.user) {
			return;
		}
		this.fetchBookmarkedPosts();
	}

	fetchBookmarkedPosts() {
		this.loading = true;
		this.postService.getBookmarkedPostsFull().subscribe({
			next: (res) => {
				console.log('Bookmarked posts:', res);
				this.posts = res.payload || [];
				this.loading = false;
				this.cdr.detectChanges();
			},
			error: (err) => {
				console.error('Error fetching bookmarked posts:', err);
				this.loading = false;
			},
		});
	}
}
