import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { AuthUser, DummyJsonLoginResponse, UserRole } from './models';

const TOKEN_KEY = 'helpdesk_access_token';
const USER_KEY = 'helpdesk_user';

// Classroom demo mapping only (real apps must enforce RBAC server-side)
const ADMIN_USERNAMES = ['emilys', 'admin'];

@Injectable({ providedIn: 'root' })
export class Auth {
  private http = inject(HttpClient);
  private readonly apiUrl = 'https://dummyjson.com/auth';

  private currentUserSignal = signal<AuthUser | null>(this.loadStoredUser());

  readonly currentUser = this.currentUserSignal.asReadonly();
  readonly isAuthenticated = computed(() => !!this.currentUserSignal());
  readonly isAdmin = computed(() => this.currentUserSignal()?.role === 'admin');

  login(username: string, password: string): Observable<DummyJsonLoginResponse> {
    return this.http
      .post<DummyJsonLoginResponse>(`${this.apiUrl}/login`, {
        username: username.trim(),
        password,
        expiresInMins: 60,
      })
      .pipe(
        tap((res) => {
          const role: UserRole = ADMIN_USERNAMES.includes(res.username.toLowerCase())
            ? 'admin'
            : 'user';

          const user: AuthUser = {
            id: res.id,
            username: res.username,
            firstName: res.firstName,
            lastName: res.lastName,
            email: res.email,
            role,
            accessToken: res.accessToken,
          };

          localStorage.setItem(TOKEN_KEY, res.accessToken);
          localStorage.setItem(USER_KEY, JSON.stringify(user));
          this.currentUserSignal.set(user);
        })
      );
  }

  getCurrentUserProfile(): Observable<DummyJsonLoginResponse> {
    return this.http.get<DummyJsonLoginResponse>(`${this.apiUrl}/me`);
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.currentUserSignal.set(null);
  }

  private loadStoredUser(): AuthUser | null {
    const token = localStorage.getItem(TOKEN_KEY);
    const rawUser = localStorage.getItem(USER_KEY);
    if (!token || !rawUser) return null;
    try {
      return JSON.parse(rawUser) as AuthUser;
    } catch {
      return null;
    }
  }
}