import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiResponse, SinglePostResponse } from '../Models/PostInterface';

@Injectable({
  providedIn: 'root',
})
export class PostService {
  private apiUrl = 'http://localhost:5085/api/Post';
  constructor(private http: HttpClient) {}

  getPosts(pageNumber: number, pageSize: number) {
    return this.http.get<ApiResponse>(`${this.apiUrl}/getPostPaginated`, {
      params: {
        PageNumber: pageNumber,
        PageSize: pageSize,
      },
    });
  }

  createPost(data: any) {
    return this.http.post(`${this.apiUrl}/createPost`, data);
  }

  getPostByid(id: any) {
    return this.http.get<SinglePostResponse>(`${this.apiUrl}/getAPost/${id}`);
  }
  updatePost(data: any) {
    return this.http.put(`${this.apiUrl}/updatePost`, data);
  }

  deletePost(id: any) {
    return this.http.delete(`${this.apiUrl}/deletePost/${id}`);
  }
}
