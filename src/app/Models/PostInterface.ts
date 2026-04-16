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
  userId: string;
  userName: string;
  createdAt: string;
}

export interface PaginatedPayload {
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  data: Post[];
}

export interface ApiResponse {
  payload: PaginatedPayload;
  message: string;
  statusCode: number;
}

export interface SinglePostResponse {
  payload: Post;
  message: string;
  statusCode: number;
}
