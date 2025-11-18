// src/app/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap, map, throwError } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private baseUrl = 'http://localhost:5000/api';
  private userSubject = new BehaviorSubject<any>(null);
  user$ = this.userSubject.asObservable();

  constructor(private http: HttpClient) {
    const user = localStorage.getItem('user');
    if (user) {
      this.userSubject.next(JSON.parse(user));
    }
  }

  // REGISTER
  register(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/register`, data).pipe(
      tap((res: any) => {
        const user = res?.user || res?.data?.user;
        const token = res?.token || res?.data?.token;

        if (user && token) {
          localStorage.setItem('token', token);
          if (res.refreshToken) localStorage.setItem('refreshToken', res.refreshToken);
          localStorage.setItem('user', JSON.stringify(user));
          this.userSubject.next(user);
        } else {
          console.error('Register failed', res);
        }
      })
    );
  }

  // LOGIN
 login(data: any): Observable<any> {
  return this.http.post(`${this.baseUrl}/auth/login`, data).pipe(
    tap((res: any) => {
      const data = res?.data;
      if (data?.user && data?.accessToken) {
        localStorage.setItem('token', data.accessToken);
        if (data.refreshToken) localStorage.setItem('refreshToken', data.refreshToken);
        localStorage.setItem('user', JSON.stringify(data.user));
        this.userSubject.next(data.user);
      }
    })
  );     
}


  // FORGOT PASSWORD
  forgotPassword(email: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/password/forgot-password`, { email });
  }

  // GET CURRENT USER
  getUser() {
    return this.userSubject.value;
  }

  // LOGOUT
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    this.userSubject.next(null);
  }

  // REFRESH TOKEN
  refreshToken(): Observable<string> {
    const refreshToken = localStorage.getItem('refreshToken');
    if (!refreshToken) {
      return throwError(() => new Error('No refresh token found'));
    }

    return this.http.post<{ accessToken: string; refreshToken?: string }>(
      `${this.baseUrl}/refresh`,
      { refreshToken }
    ).pipe(
      map(res => {
        localStorage.setItem('token', res.accessToken);
        if (res.refreshToken) localStorage.setItem('refreshToken', res.refreshToken);
        return res.accessToken;
      })
    );
  }
}
