import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LoginRequest, LoginResponse } from '../Models/LoginInterface';
import { Observable } from 'rxjs';
import { RegisterRequest, RegisterResponse } from '../Models/RegisterInterface';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'http://localhost:5085/api/user/Auth';
  constructor(private http: HttpClient) {}

  login(data: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, data);
  }

  //send refresh token to backend
  refreshToken() {
    const refreshToken = localStorage.getItem('RefreshToken');
    return this.http.post<any>(`${this.apiUrl}/refresh`, refreshToken);
  }

  getToken() {
    return localStorage.getItem('AccessToken');
  }
  logout() {
    localStorage.removeItem('user');
    localStorage.removeItem('isLoggedIn');
  }

  register(data: RegisterRequest): Observable<RegisterResponse> {
    return this.http.post<RegisterResponse>(`${this.apiUrl}/register`, data);
  }
}
