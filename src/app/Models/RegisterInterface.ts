export interface RegisterResponse {
  payload: boolean;
  message: string;
  statusCode: number;
}
export interface RegisterRequest {
  firstname: string;
  lastname: string;
  email: string;
  password: string;
}
