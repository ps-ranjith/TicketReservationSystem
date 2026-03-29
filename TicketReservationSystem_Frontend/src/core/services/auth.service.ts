import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { LoginRequest, LoginResponse } from '../model/auth.model';
import { environment } from '../../environment/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private authUrl = `${environment.baseUrl}/auth`;

  private readonly TOKEN_KEY    = 'auth_token';
  private readonly ROLE_KEY     = 'auth_role';
  private readonly USERNAME_KEY = 'auth_username';

  constructor(private http: HttpClient, private router: Router) {}

  login(request: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.authUrl}/login`, request).pipe(
      tap(response => this.saveSession(response))
    );
  }

  register(username: string, password: string, role: string): Observable<any> {
    return this.http.post(`${this.authUrl}/register`, { username, password, role });
  }

  private saveSession(response: LoginResponse): void {
    localStorage.setItem(this.TOKEN_KEY,    response.token);
    localStorage.setItem(this.ROLE_KEY,     response.role);
    localStorage.setItem(this.USERNAME_KEY, response.username);
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.ROLE_KEY);
    localStorage.removeItem(this.USERNAME_KEY);
    this.router.navigate(['/login']);
  }

  getToken(): string | null    { return localStorage.getItem(this.TOKEN_KEY); }
  getRole(): string | null     { return localStorage.getItem(this.ROLE_KEY); }
  getUsername(): string | null { return localStorage.getItem(this.USERNAME_KEY); }
  isLoggedIn(): boolean        { return !!this.getToken(); }
  isAdmin(): boolean           { return this.getRole() === 'ROLE_ADMIN'; }
}
