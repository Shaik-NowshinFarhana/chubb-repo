import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  protected auth = inject(Auth);
  private router = inject(Router);

  username = '';
  password = '';
  errorMessage = signal('');
  isLoading = signal(false);

  onSubmit(): void {
    this.errorMessage.set('');
    this.isLoading.set(true);

    this.auth.login(this.username, this.password).subscribe({
      next: () => {
        this.isLoading.set(false);
        this.router.navigate(['/dashboard']);
      },
      error: () => {
        this.isLoading.set(false);
        this.errorMessage.set('Login failed. Check your DummyJSON credentials.');
      },
    });
  }

  fillDemoAdmin(): void {
    this.username = 'emilys';
    this.password = 'emilyspass';
  }

  fillDemoUser(): void {
    this.username = 'michaelw';
    this.password = 'michaelwpass';
  }

  logout(): void {
    this.auth.logout();
  }
}