import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PostService } from '../../Services/post.service';
import { Dialog, DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { AuthService } from '../../Services/auth.service';
import { Category } from '../create-post/create-post';
import { EditorModule } from 'primeng/editor';
import { SelectModule } from 'primeng/select';

@Component({
	selector: 'app-update-post',
	imports: [
		Dialog,
		ReactiveFormsModule,
		DialogModule,
		InputTextModule,
		ButtonModule,
		EditorModule,
		SelectModule,
	],
	templateUrl: './update-post.html',
	styleUrl: './update-post.css',
})
export class UpdatePost implements OnInit {
	visible = false;
	form: FormGroup;

	postId: string | null = null;

	constructor(
		private fb: FormBuilder,
		private postService: PostService,
		private authService: AuthService,
	) {
		this.form = this.fb.group({
			title: ['', Validators.required],
			content: ['', Validators.required],
			category: ['', Validators.required],
		});
	}

	categories: Category[] = [];
	selectedCategory: Category | undefined;

	ngOnInit() {
		this.categories = [
			{ name: 'Technology', value: 'Tech' },
			{ name: 'Business', value: 'Business' },
			{ name: 'Innovation', value: 'Innovation' },
			{ name: 'Health', value: 'Health' },
			{ name: 'Education', value: 'Education' },
		];
	}

	open(id: string) {
		this.visible = true;
		this.postId = id;

		this.postService.getPostByid(id).subscribe({
			next: (res) => {
				const post = res.payload;
				console.log(post);

				this.form.patchValue({
					title: post.title,
					content: post.content,
					category: post.category,
				});
			},
			error: (err) => console.error(err),
		});
	}

	// UPDATE
	submit() {
		if (this.form.invalid || !this.postId) return;

		const user = this.authService.getCurrentUser();

		if (!user) {
			alert('User not found');
			return;
		}

		// const user = JSON.parse(userData);
		// console.log(user);

		const payload = {
			id: this.postId,
			title: this.form.value.title,
			content: this.form.value.content,
			category: this.form.value.category,
			userId: user.userId,
		};

		this.postService.updatePost(payload).subscribe({
			next: () => {
				alert('Post updated!');
				this.visible = false;
				this.form.reset();
				window.location.reload(); // simple for now
			},
			error: () => alert('Update failed'),
		});
	}
}
