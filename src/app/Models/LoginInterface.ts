// export interface LoginResponse {
//   token: string;
//   user: any;
// }

export interface LoginResponse {
  payload: {
    accessToken: string;
    refreshToken: string;
  };
  message: string;
  statusCode: number;
}
export interface LoginRequest {
  email: string;
  password: string;
}
