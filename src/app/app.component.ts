import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header style="position:sticky;top:0;z-index:10;background:rgba(255,255,255,.7);backdrop-filter:saturate(140%) blur(8px);border-bottom:1px solid var(--border);">
      <div class="container h-stack space-between" style="padding:10px 0;">
        <div class="h-stack" style="gap:10px;">
          <div style="width:18px;height:18px;border-radius:6px;background:linear-gradient(135deg,#8bd3ff, #caa7ff 70%);"></div>
          <strong style="font-size:1.05rem;">Angular Starter</strong>
          <span class="badge">SPA</span>
        </div>
        <nav class="h-stack" style="gap:8px;">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}" class="btn small">Home</a>
          <a routerLink="/api-data" routerLinkActive="active" class="btn small ghost">API Data</a>
          <a routerLink="/feedback" routerLinkActive="active" class="btn small primary">Feedback</a>
        </nav>
      </div>
    </header>

    <main class="container">
      <router-outlet />
    </main>

    <footer class="container text-weak" style="padding:18px 0;">
      <hr style="border:0;border-top:1px solid var(--border); margin: 10px 0 14px;">
      <div class="h-stack space-between">
        <span>Angular 20 • HttpClient • Reactive Forms</span>
        <span>© {{ year }}</span>
      </div>
    </footer>
  `,
  styles: [`
    a.active{ font-weight:700; text-decoration: underline; text-underline-offset:4px; }
  `]
})
export class AppComponent {
  year = new Date().getFullYear();
}
