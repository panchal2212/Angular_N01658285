import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { delay, Observable } from 'rxjs';

export interface Post { userId:number; id:number; title:string; body:string; }

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly BASE = 'https://jsonplaceholder.typicode.com';
  constructor(private http: HttpClient) {}

  getPosts(limit = 9): Observable<Post[]> {
    return this.http.get<Post[]>(`${this.BASE}/posts?_limit=${limit}`).pipe(
      delay(250) // keeps a small visible loading state
    );
  }
}
