import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiResponse, PaginatedPayload, Post } from '../Models/PostInterface';

@Injectable({
	providedIn: 'root',
})
export class PostService {
	private apiUrl = 'http://localhost:5085/api/Post';
	private bookmarkApiUrl = 'http://localhost:5085/api/Bookmark';
	constructor(private http: HttpClient) {}

	getPosts(pageNumber: number, pageSize: number, category: string, searchParams: string) {
		return this.http.get<ApiResponse<PaginatedPayload<Post>>>(
			`${this.apiUrl}/getPostPaginated`,
			{
				params: {
					PageNumber: pageNumber,
					PageSize: pageSize,
					category: category,
					searchParams: searchParams,
				},
			},
		);
	}

	createPost(data: any) {
		return this.http.post(`${this.apiUrl}/createPost`, data);
	}

	getPostByid(id: any) {
		return this.http.get<ApiResponse<Post>>(`${this.apiUrl}/getAPost/${id}`);
	}

	getAllPostsByUserId(id: string) {
		return this.http.get<ApiResponse<Post[]>>(`${this.apiUrl}/getAllPostByUserId/${id}`);
	}

	updatePost(data: any) {
		return this.http.put(`${this.apiUrl}/updatePost`, data);
	}

	deletePost(id: any) {
		return this.http.delete(`${this.apiUrl}/deletePost/${id}`);
	}

	toggleBookmark(postId: string) {
		return this.http.post<ApiResponse<boolean>>(
			`${this.bookmarkApiUrl}/toggle`,
			JSON.stringify(postId),
			{
				headers: { 'Content-Type': 'application/json' },
			},
		);
	}

	getBookmarkedPosts() {
		return this.http.get<ApiResponse<string[]>>(`${this.bookmarkApiUrl}/bookmarked-posts`);
	}

	getBookmarkedPostsFull() {
		return this.http.get<ApiResponse<Post[]>>(`${this.bookmarkApiUrl}/bookmarked-posts-full`);
	}
}
