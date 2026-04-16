import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly API_URL = 'http://localhost:8080/auth';

	constructor(private http: HttpClient) {}

	login(data: any) {
    this.logout();
		return this.http.post(`${this.API_URL}/login`, data);
	}

  register(data: any) {
    return this.http.post(`${this.API_URL}/register`, data);
  }

	saveToken(token: string) {
		localStorage.setItem('token', token);
	}

	getToken() {
		return localStorage.getItem('token');
	}

	logout() {
		localStorage.removeItem('token');
	}

	isLoggedIn(): boolean {
		return !!this.getToken();
	}

  getUserData() {
    const token = this.getToken();
    if (token) {
      try {
        const decoded: any = jwtDecode(token);

        return {
          email: decoded.sub,
          name: decoded.name
        };
      } catch (error) {
        console.error("Token inválido", error);
        return null;
      }
    }
    return null;
  }

  getUserName(): string {
    const user = this.getUserData();
    return user ? user.name : '';
  }
}
