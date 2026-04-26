import { CommonModule } from '@angular/common';
import {
	Component,
	EventEmitter,
	inject,
	Input,
	OnInit,
	Output,
	OnChanges,
	SimpleChanges,
} from '@angular/core';
import { Post } from '../../Models/PostInterface';
import { AuthService } from '../../Services/auth.service';
import { Router } from '@angular/router';
import { PostService } from '../../Services/post.service';

export interface Blog {
	tag: string;
	title: string;
	author: string;
	date: string;
	featured?: boolean;
}

@Component({
	selector: 'app-blog-card',
	imports: [CommonModule],
	templateUrl: './blog-card.html',
	styleUrl: './blog-card.css',
})
export class BlogCard implements OnInit, OnChanges {
	authService = inject(AuthService);
	postService = inject(PostService);
	router = inject(Router);

	isBookMarked = false;
	isBookmarkLoading = false;
	@Input({ required: true }) post!: Post;
	@Input() bookmarkedPostIds: string[] = [];
	@Input() showBookmark: boolean = false;
	@Output() edit = new EventEmitter<string>();
	@Output() delete = new EventEmitter<string>();
	@Output() bookmarkToggled = new EventEmitter<void>();

	editPost() {
		this.edit.emit(this.post.id); // send id
	}

	deletePost() {
		this.delete.emit(this.post.id); // send id
	}

	isOwner = false;

	ngOnInit() {
		// const user = JSON.parse(localStorage.getItem('user') || '{}');
		const userId = this.authService.getUserId();
		this.isOwner = userId === this.post.userId;

		this.isBookMarked = this.bookmarkedPostIds.includes(this.post.id);
		// console.log('User :', user);
		// console.log('Post:', this.post);

		// console.log('CARD RECEIVED:', this.post);
	}

	ngOnChanges(changes: SimpleChanges) {
		if (changes['bookmarkedPostIds'] && !this.isBookmarkLoading) {
			this.isBookMarked = this.bookmarkedPostIds.includes(this.post.id);
		}
	}

	goToPostPage() {
		this.router.navigate(['/posts', this.post.id]);
	}

	formatContent(content: string): string {
		if (!content) return '';
		return content
			.replace(/<[^>]*>/g, '')
			.replace(/\s+/g, ' ')
			.trim();
	}

	toggleBookmark() {
		if (this.isBookmarkLoading) return;

		this.isBookmarkLoading = true;

		this.isBookMarked = !this.isBookMarked;

		this.postService.toggleBookmark(this.post.id).subscribe({
			next: (res: any) => {
				this.bookmarkToggled.emit();
				this.isBookmarkLoading = false;
			},
			error: (err) => {
				this.isBookMarked = !this.isBookMarked;
				this.isBookmarkLoading = false;
			},
		});
	}
}
