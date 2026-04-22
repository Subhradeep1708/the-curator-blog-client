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

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, BlogCard, PaginatorModule, UpdatePost, DeletePost, CreatePost],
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

  first: number = 0;
  rows: number = 5;

  onPageChange(event: PaginatorState) {
    this.first = event.first ?? 0;
    this.rows = event.rows ?? 10;

    this.pageNumber = Math.floor(this.first / this.rows) + 1;
    this.pageSize = this.rows;

    this.fetchPosts();
  }

  ngOnInit() {
    this.fetchPosts();
    // console.log(this.posts);
  }

  fetchPosts() {
    this.postService.getPosts(this.pageNumber, this.pageSize).subscribe({
      next: (res) => {
        // console.log('API RESPONSE:', res.payload.data);

        this.posts = [...res.payload.data];
        this.totalCount = res.payload.totalCount;
        // console.log('POSTS AFTER SET:', this.posts);

        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  trackById(index: number, item: any) {
    return item.id;
  }
}
