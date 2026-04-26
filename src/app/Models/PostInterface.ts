// export interface PaginatedResponse<T> {
//   data: T[];
//   totalCount: number;
//   pageNumber: number;
//   pageSize: number;
// }
// export interface PostRequest {
//   pageNumber: number;
//   pageSize: number;
// }

export interface Post {
	id: string;
	title: string;
	content: string;
	category: string;
	userId: string;
	userName: string;
	createdAt: string;
}
export interface User {
	createdAt: string;
	email: string;
	firstname: string;
	id: string;
	lastname: string;
}

export interface PaginatedPayload<T> {
	totalCount: number;
	pageNumber: number;
	pageSize: number;
	category: string;
	data: T[];
}

// export interface ApiResponse {
//   payload: PaginatedPayload;
//   message: string;
//   statusCode: number;
// }

// export interface SinglePostResponse {
//   payload: Post;
//   message: string;
//   statusCode: number;
// }

export interface ApiResponse<T> {
	payload: T;
	message: string;
	statusCode: number;
}
