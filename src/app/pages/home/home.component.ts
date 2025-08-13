import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="card" style="padding:24px;">
      <div class="kicker">Welcome</div>
      <h1 class="section-title">Clean starter for Angular assignments</h1>
      <p class="text-weak" style="max-width:70ch">
        Navigate between pages, fetch data from a public API, and submit a reactive feedback form.
      </p>

      <div class="h-stack" style="gap:10px; margin-top:14px;">
        <a routerLink="/api-data" class="btn primary">Explore API Data</a>
        <a routerLink="/feedback" class="btn">Leave Feedback</a>
      </div>
    </section>

    <section style="margin-top:16px;" class="grid cols-3">
      <article class="card">
        <div class="kicker">Routing</div>
        <h3 class="section-title">Instant navigation</h3>
        <p class="text-weak">Angular Router swaps views without page reloads.</p>
      </article>
      <article class="card">
        <div class="kicker">Data</div>
        <h3 class="section-title">HttpClient service</h3>
        <p class="text-weak">JsonPlaceholder posts fetched via a typed service.</p>
      </article>
      <article class="card">
        <div class="kicker">Forms</div>
        <h3 class="section-title">Reactive validation</h3>
        <p class="text-weak">Required fields, email pattern, and message length.</p>
      </article>
    </section>
  `
})
export class HomeComponent {}
