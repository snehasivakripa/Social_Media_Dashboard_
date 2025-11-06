import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Post {
  id?: string;
  userId: string;
  content: string;
  likes?: number;
  comments?: string[];
}

@Injectable({
  providedIn: 'root'
})
export class PostService {
  private baseUrl = 'http://localhost:8080/api/posts';

  constructor(private http: HttpClient) { }

  getAllPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(this.baseUrl);
  }

  getUserPosts(userId: string): Observable<Post[]> {
    return this.http.get<Post[]>(`${this.baseUrl}/${userId}`);
  }

  createPost(post: Post): Observable<Post> {
    return this.http.post<Post>(this.baseUrl, post);
  }

  likePost(postId: string, userId: string): Observable<string> {
    let params = new HttpParams().set('postId', postId).set('userId', userId);
    return this.http.post<string>(`${this.baseUrl}/like`, null, { params });
  }

  commentPost(postId: string, comment: string): Observable<string> {
    let params = new HttpParams().set('postId', postId).set('comment', comment);
    return this.http.post<string>(`${this.baseUrl}/comment`, null, { params });
  }
}
