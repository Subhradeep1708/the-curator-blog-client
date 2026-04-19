import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { PostService } from '../../Services/post.service';
import { Post } from '../../Models/PostInterface';
import { BlogCard } from '../../Components/blog-card/blog-card';
import { UpdatePost } from '../../Components/update-post/update-post';
import { DeletePost } from '../../Components/delete-post/delete-post';

@Component({
  selector: 'app-user-posts',
  imports: [BlogCard, UpdatePost, DeletePost],
  templateUrl: './user-posts.html',
  styleUrl: './user-posts.css',
})
export class UserPosts implements OnInit {
  allPosts: Post[] = [];
  user: any = null;
  cdr = inject(ChangeDetectorRef);
  postService = inject(PostService);

  ngOnInit(): void {
    // console.log(this.user.id);
    const storedUser = localStorage.getItem('user');
    this.user = storedUser ? JSON.parse(storedUser) : null;
    if (!this.user) {
      return;
    }
    this.fetchAllPost();
  }

  fetchAllPost() {
    this.postService.getAllPostsByUserId(this.user.id).subscribe({
      next: (res) => {
        // console.log(res);

        this.allPosts = [...res.payload];
        // console.log(this.allPosts);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
      },
    });
  }
}
