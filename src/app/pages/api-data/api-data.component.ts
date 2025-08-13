import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, Post } from '../../services/api.service';

@Component({
  selector: 'app-api-data',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="card" style="padding:18px;">
      <div class="h-stack space-between" style="margin-bottom:10px;">
        <div>
          <div class="kicker">Public API</div>
          <h2 class="section-title" style="margin:4px 0 0;">Posts</h2>
        </div>
        <button class="btn small" (click)="reload()">Reload</button>
      </div>

      <div *ngIf="loading" class="text-weak">Loading posts…</div>
      <div *ngIf="error" class="text-weak" style="color:var(--danger);">Failed to load data. Please try again.</div>

      <div *ngIf="!loading && !error">
        <table class="table">
          <thead>
            <tr>
              <th style="width:80px;">ID</th>
              <th>Title</th>
              <th style="width:45%;">Body</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let post of posts">
              <td>{{ post.id }}</td>
              <td>{{ post.title }}</td>
              <td>{{ post.body }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  `
})
export class ApiDataComponent implements OnInit {
  posts: Post[] = [];
  loading = false;
  error = false;

  constructor(private api: ApiService) {}

  ngOnInit(): void { this.fetch(); }

  reload(){ this.fetch(true); }

  private fetch(force=false){
    this.loading = true; this.error = false;
    this.api.getPosts(force ? 12 : 12).subscribe({
      next: data => { this.posts = data; this.loading = false; },
      error: () => { this.error = true; this.loading = false; }
    });
  }
}
