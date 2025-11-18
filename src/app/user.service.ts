import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UserService {
  private apiUrl = 'http://localhost:5000/api/users';

  constructor(private http: HttpClient) {}

  /**
   * ✅ Get all users with pagination
   * @param page current page number
   * @param limit number of users per page
   */
  getAllUsers(page: number = 1, limit: number = 5): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}?page=${page}&limit=${limit}`);
  }

  /**
   * ✅ Get a single user by ID
   */
  getUserById(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  /**
   * ✅ Create a new user
   */
  addUser(user: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, user);
  }

  /**
   * ✅ Update user by ID
   */
  updateUser(id: string, user: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, user);
  }

  /**
   * ✅ Delete user by ID
   */
  deleteUser(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}
