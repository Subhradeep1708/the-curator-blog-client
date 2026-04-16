import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Post } from '../../Models/PostInterface';
import { UpdatePost } from "../update-post/update-post";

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
export class BlogCard implements OnInit {
  @Input({ required: true }) post!: Post;
  @Output() edit = new EventEmitter<string>();
  @Output() delete = new EventEmitter<string>();

  editPost() {
    this.edit.emit(this.post.id); // send id
  }

  deletePost() {
    this.delete.emit(this.post.id); // send id
  }

  isOwner = false;

  ngOnInit() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    this.isOwner = user?.id === this.post.userId;
    // console.log('User :', user);
    // console.log('Post:', this.post);

    // console.log('CARD RECEIVED:', this.post);
  }
}
