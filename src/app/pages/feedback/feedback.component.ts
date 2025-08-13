import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

type SavedFeedback = { name:string; email:string; message:string; savedAt?:number };

@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="grid cols-3">
      <section class="card" style="grid-column: 1 / -1; padding: 18px;">
        <div class="kicker">Feedback</div>
        <h2 class="section-title" style="margin:4px 0 0;">Tell us what you think</h2>
        <p class="text-weak">Submissions are saved to your browser (Local Storage).</p>
      </section>

      <!-- Form -->
      <section class="card" style="padding:18px; grid-column: span 2;">
        <form [formGroup]="form" (ngSubmit)="onSubmit()" novalidate style="display:grid; gap:12px;">
          <div>
            <label class="label" for="name">Name</label>
            <input id="name" type="text" class="input" formControlName="name" placeholder="Your full name">
            <div class="error" *ngIf="c('name')?.touched && c('name')?.errors?.['required']">Name is required.</div>
            <div class="error" *ngIf="c('name')?.touched && c('name')?.errors?.['minlength']">Min 2 characters.</div>
          </div>

          <div>
            <label class="label" for="email">Email</label>
            <input id="email" type="email" class="input" formControlName="email" placeholder="you@example.com">
            <div class="error" *ngIf="c('email')?.touched && c('email')?.errors?.['required']">Email is required.</div>
            <div class="error" *ngIf="c('email')?.touched && c('email')?.errors?.['email']">Enter a valid email.</div>
          </div>

          <div>
            <label class="label" for="message">Message</label>
            <textarea id="message" class="textarea" formControlName="message" placeholder="Type your message…"></textarea>
            <div class="error" *ngIf="c('message')?.touched && c('message')?.errors?.['required']">Message is required.</div>
            <div class="error" *ngIf="c('message')?.touched && c('message')?.errors?.['minlength']">Min 10 characters.</div>
          </div>

          <div class="h-stack space-between" style="margin-top:4px;">
            <button class="btn primary" type="submit" [disabled]="form.invalid">Submit</button>
            <button class="btn" type="button" (click)="clear()">Clear Saved</button>
          </div>
        </form>
      </section>

      <!-- Recent submissions -->
      <section class="card" style="padding:18px;">
        <div class="h-stack space-between">
          <div>
            <div class="kicker">Recent</div>
            <h3 class="section-title">Recently Submitted Feedback</h3>
          </div>
          <span class="badge">{{ allFeedback.length }} total</span>
        </div>

        <p class="text-weak" *ngIf="allFeedback.length === 0">No items yet.</p>

        <div *ngIf="allFeedback.length > 0" style="display:grid; gap:12px;">
          <article class="card" *ngFor="let fb of allFeedback" style="padding:14px;">
            <div class="h-stack space-between">
              <strong>{{ fb.name }}</strong>
              <span class="badge truncate" title="{{ fb.email }}">{{ fb.email }}</span>
            </div>
            <p class="text-weak" style="white-space:pre-wrap; margin:8px 0 0;">{{ fb.message }}</p>
            <p class="text-weak" style="margin:6px 0 0;">Saved: {{ (fb.savedAt ?? 0) ? (fb.savedAt | date:'short') : 'N/A' }}</p>
          </article>
        </div>
      </section>
    </div>
  `
})
export class FeedbackComponent {
  private fb = new FormBuilder();

  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  allFeedback: SavedFeedback[] = [];

  ngOnInit(){ this.load(); }
  c(path: 'name'|'email'|'message'){ return this.form.get(path); }

  onSubmit(){
    if(this.form.invalid){ this.form.markAllAsTouched(); return; }
    const v = this.form.value as Omit<SavedFeedback, 'savedAt'>;
    const saved: SavedFeedback = { ...v, savedAt: Date.now() };
    const arr = this.getStored();
    arr.unshift(saved);
    localStorage.setItem('feedback', JSON.stringify(arr));
    this.form.reset();
    this.load();
  }

  clear(){
    localStorage.removeItem('feedback');
    this.allFeedback = [];
  }

  private load(){
    const normalized = this.getStored().map(f => ({ ...f, savedAt: f.savedAt ?? Date.now() }));
    localStorage.setItem('feedback', JSON.stringify(normalized));
    this.allFeedback = normalized;
  }

  private getStored(): SavedFeedback[]{
    try { return JSON.parse(localStorage.getItem('feedback') || '[]') as SavedFeedback[]; }
    catch { return []; }
  }
}
