import { Component } from '@angular/core';
import {
	FormBuilder,
	FormGroup,
	FormsModule,
	ReactiveFormsModule,
	Validators,
} from '@angular/forms';
import { PostService } from '../../Services/post.service';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DialogModule } from 'primeng/dialog';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { SelectModule } from 'primeng/select';
import { AuthService } from '../../Services/auth.service';
import { EditorModule } from 'primeng/editor';

export interface Category {
	name: string;
	value: string;
}

@Component({
	selector: 'app-create-post',
	imports: [
		ReactiveFormsModule,
		DialogModule,
		InputTextModule,
		ButtonModule,
		AutoCompleteModule,
		FormsModule,
		SelectModule,
		EditorModule,
		FormsModule,
	],
	templateUrl: './create-post.html',
	styleUrl: './create-post.css',
})
export class CreatePost {
	visible = false;
	form: FormGroup;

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

	open() {
		this.visible = true;
	}

	submit() {
		if (this.form.invalid) return;

		const userId = this.authService.getUserId();
		// console.log('UserId:', userId);

		// const user = JSON.parse(localStorage.getItem('user') || '{}');
		// 		let content = this.form.value.content;

		// 		// Extract first image
		// 		const imgMatch = content.match(/<img[^>]+>/);

		// 		// Extract first text as title
		// 		const textMatch = content.replace(/<[^>]*>/g, '').split('\n')[0];

		// 		const formattedContent = `
		//     <h1>${this.form.value.title}</h1>
		//     ${imgMatch ? imgMatch[0] : ''}
		//     ${content}
		//   `;

		const payload = {
			title: this.form.value.title,
			content: this.form.value.content,
			category: this.form.value.category,
			userId: userId,
		};

		console.log('payload', payload);

		this.postService.createPost(payload).subscribe({
			next: () => {
				alert('Post created!');
				this.visible = false;
				this.form.reset();
			},
			error: (err) => {
				console.error(err);
				console.log(err.error);
				alert(err.error?.message || 'Failed to create post');
			},
		});
	}

	//  dropdown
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
}
