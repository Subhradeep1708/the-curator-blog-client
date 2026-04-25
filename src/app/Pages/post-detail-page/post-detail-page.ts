import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule, Location } from '@angular/common';
import { PostService } from '../../Services/post.service';

@Component({
	selector: 'app-post-detail-page',
	imports: [CommonModule],
	templateUrl: './post-detail-page.html',
	styleUrl: './post-detail-page.css',
})
export class PostDetailPage {
	isSaved: boolean = false;
	post: any;
	postService = inject(PostService);
	private cdr = inject(ChangeDetectorRef);

	constructor(
		private route: ActivatedRoute,
		private location: Location,
	) {}

	ngOnInit() {
		this.route.paramMap.subscribe((params) => {
			const id = params.get('id');
			this.getPost(id);
		});
	}

	getPost(id: string | null) {
		if (!id) return;

		this.postService.getPostByid(id).subscribe({
			next: (res) => {
				// console.log('API RESPONSE:', res.payload.data);

				this.post = res.payload;
				// this.totalCount = res.payload.totalCount;
				console.log('POSTS AFTER SET:', this.post);

				this.cdr.detectChanges();
			},
			error: (err) => {
				console.error(err);
			},
		});
		// call your service here
		console.log('Fetch post:', id);
	}

	goBack() {
		this.location.back();
	}

	toggleSave() {
		this.isSaved = !this.isSaved;
	}

	formatContent(content: string): string {
		if (!content) return '';
		return content.replace(/<[^>]*>/g, '');
	}
}
