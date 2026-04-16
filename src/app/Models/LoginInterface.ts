// export interface LoginResponse {
//   token: string;
//   user: any;
// }

export interface LoginResponse {
  payload: {
    id: string;
    firstname: string;
    lastname: string;
    email: string;
    createdAt: string;
  };
  message: string;
  statusCode: number;
}
export interface LoginRequest {
  email: string;
  password: string;
}
