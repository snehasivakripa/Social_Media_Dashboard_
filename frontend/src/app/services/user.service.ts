import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface User {
  id?: string;
  username: string;
  password: string;
}


@Injectable({
  providedIn: 'root'
})
export class UserService {
  private baseUrl = 'http://localhost:8080/api/users';

  constructor(private http: HttpClient) { }

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.baseUrl}/getUsers`);
  }

  register(user: User): Observable<User> {
    return this.http.post<User>(`${this.baseUrl}/register`, user);
  }

login(user: User): Observable<string> {
  return this.http.post(`${this.baseUrl}/login`, user, { responseType: 'text' });
}


  addFriend(userId: string, friendId: string): Observable<string> {
    let params = new HttpParams().set('userId', userId).set('friendId', friendId);
    return this.http.post<string>(`${this.baseUrl}/addFriend`, null, { params });
  }
}

