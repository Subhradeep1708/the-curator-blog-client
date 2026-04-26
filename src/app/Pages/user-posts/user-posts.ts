import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { PostService } from '../../Services/post.service';
import { Post } from '../../Models/PostInterface';
import { BlogCard } from '../../Components/blog-card/blog-card';
import { UpdatePost } from '../../Components/update-post/update-post';
import { DeletePost } from '../../Components/delete-post/delete-post';
import { AuthService } from '../../Services/auth.service';
import { Skeleton } from 'primeng/skeleton';

@Component({
	selector: 'app-user-posts',
	imports: [BlogCard, UpdatePost, DeletePost, Skeleton],
	templateUrl: './user-posts.html',
	styleUrl: './user-posts.css',
})
export class UserPosts implements OnInit {
	allPosts: Post[] = [];

	loading = false;

	// user: any = null;
	cdr = inject(ChangeDetectorRef);
	postService = inject(PostService);
	authService = inject(AuthService);

	user: any = this.authService.getCurrentUser();
	userId: any = this.authService.getUserId();

	ngOnInit(): void {
		// console.log(this.user);
		// console.log(this.userId);

		if (!this.user) {
			return;
		}
		this.fetchAllPost();
	}

	fetchAllPost() {
		this.loading = true;
		this.postService.getAllPostsByUserId(this.userId).subscribe({
			next: (res) => {
				// console.log(res);

				this.allPosts = [...res.payload];
				// console.log(this.allPosts);
				this.loading = false;
				this.cdr.detectChanges();
			},
			error: (err) => {
				console.error(err);
				this.loading = true;
			},
		});
	}
}
