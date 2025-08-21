import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { HttpHeaders } from '@angular/common/http';



export interface AuthResponse {
  token: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;

  constructor(private http: HttpClient) {}

  register(data: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, data);
      
      
    
  }

  login(data: LoginRequest): Observable<AuthResponse> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'});
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/login`,
      data,
      {headers}
    );
  }

  /** Salvează token-ul JWT în localStorage */
  saveToken(token: string): void {
    localStorage.setItem('token', token);
  }

  /** Returnează token-ul JWT din localStorage (sau null dacă nu există) */
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  /** Şterge token-ul la logout */
  logout(): void {
    localStorage.removeItem('token');
  }
}
