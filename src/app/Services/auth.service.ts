import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LoginRequest, LoginResponse } from '../Models/LoginInterface';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { RegisterRequest, RegisterResponse } from '../Models/RegisterInterface';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'http://localhost:5085/api/user/Auth';

  private userSubject = new BehaviorSubject<any>(null);
  user$ = this.userSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadUserFromStorage();
  }

  login(data: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, data).pipe(
      tap((res) => {
        const accessToken = res.payload.accessToken;
        const refreshToken = res.payload.refreshToken;

        localStorage.setItem('AccessToken', accessToken);
        localStorage.setItem('RefreshToken', refreshToken);

        const decoded: any = jwtDecode(accessToken);
        this.userSubject.next(decoded);
      }),
    );
  }

  private loadUserFromStorage() {
    const token = localStorage.getItem('AccessToken');

    if (token) {
      try {
        const decoded: any = jwtDecode(token);
        this.userSubject.next(decoded);
      } catch {
        this.logout();
      }
    }
  }

  setTokens(accessToken: string, refreshToken: string) {
    localStorage.setItem('AccessToken', accessToken);
    localStorage.setItem('RefreshToken', refreshToken);

    const decoded: any = jwtDecode(accessToken);
    this.userSubject.next(decoded);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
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
    localStorage.removeItem('AccessToken');
    localStorage.removeItem('RefreshToken');

    this.userSubject.next(null);
  }

  register(data: RegisterRequest): Observable<RegisterResponse> {
    return this.http.post<RegisterResponse>(`${this.apiUrl}/register`, data);
  }
  getCurrentUser() {
    return this.userSubject.value;
  }
  getUserId(): string | null {
    const user = this.userSubject.value;
    return user ? user.userId : null;
  }
}
