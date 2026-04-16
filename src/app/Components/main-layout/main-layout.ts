import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Post } from '../../Models/PostInterface';
import { PostService } from '../../Services/post.service';
import { CommonModule } from '@angular/common';
import { BlogCard } from '../blog-card/blog-card';
import { Paginator, PaginatorModule, PaginatorState } from 'primeng/paginator';
import { UpdatePost } from '../update-post/update-post';
import { DeletePost } from '../delete-post/delete-post';

@Component({
  selector: 'app-main-layout',
  imports: [CommonModule, BlogCard, PaginatorModule, UpdatePost, DeletePost],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayout implements OnInit {
  // blogs: Blog[] = [
  //   {
  //     tag: 'Volume I • No. 04',
  //     title: 'The architecture of silence in modern living',
  //     author: 'Elias Thorne',
  //     date: 'October 14, 2023',
  //   },
  //   {
  //     tag: 'Volume II • No. 12',
  //     title: 'On the preservation of physical archives',
  //     author: 'Sloane Vane',
  //     date: 'September 28, 2023',
  //   },
  //   {
  //     tag: 'Collection • Essentials',
  //     title: 'Ritual as a form of creative resistance',
  //     author: 'Marcus Aris',
  //     date: 'September 12, 2023',
  //   },
  //   {
  //     tag: 'Featured Perspective',
  //     title:
  //       '"The digital age requires a curated eye to separate the signal from the infinite noise."',
  //     author: 'Editorial Board',
  //     date: 'August 30, 2023',
  //     featured: true,
  //   },
  //   {
  //     tag: 'Notes • Field Study',
  //     title: 'A study in monochrome: The aesthetics of winter',
  //     author: 'Elena Rossi',
  //     date: 'August 15, 2023',
  //   },
  //   {
  //     tag: 'Volume II • No. 01',
  //     title: 'Typographic hierarchy and the psychology of reading',
  //     author: 'Julian Graves',
  //     date: 'July 22, 2023',
  //   },
  // ];
  // postService = inject(PostService);

  private postService = inject(PostService);
  private cdr = inject(ChangeDetectorRef);
  posts!: Post[];
  totalCount = 9;
  pageNumber = 1;
  pageSize = 4;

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
    console.log(this.posts);
  }

  fetchPosts() {
    this.postService.getPosts(this.pageNumber, this.pageSize).subscribe({
      next: (res) => {
        console.log('API RESPONSE:', res.payload.data);

        this.posts = [...res.payload.data];
        this.totalCount = res.payload.totalCount;
        console.log('POSTS AFTER SET:', this.posts);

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
