import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private apiUrl = 'http://localhost:5000/api/students'; 
  private usersUrl = 'http://localhost:5000/api/users'; 

  constructor(private http: HttpClient) {}

  refreshToken() {
  const token = localStorage.getItem('refreshToken');
  return this.http.post<{ accessToken: string }>('http://localhost:5000/api/auth/refresh', { refreshToken: token });
}

  getStudents(page: number = 1, limit: number = 5): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}?page=${page}&limit=${limit}`);
  }

  addStudent(student: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, student);
  }

  updateStudent(id: string, student: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, student);
  }

  deleteStudent(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }

  getAllUsers(): Observable<any> {
    return this.http.get<any>(this.usersUrl); 
  }
}
