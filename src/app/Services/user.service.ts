import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiResponse, User } from '../Models/PostInterface';
import { Observable } from 'rxjs';

@Injectable({
	providedIn: 'root',
})
export class UserService {
	private apiUrl = 'http://localhost:5085/api/User';
	constructor(private http: HttpClient) {}

	getAllUsers(searchParams: string = '') {
		return this.http.get<ApiResponse<User[]>>(`${this.apiUrl}/getAllUsers`, {
			params: { searchParams: searchParams },
		});
	}
}
