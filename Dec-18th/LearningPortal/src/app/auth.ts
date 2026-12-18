import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Auth {
  private readonly loggedInSignal = signal(false);
  readonly isLoggedIn = this.loggedInSignal.asReadonly();
  readonly currentUser = {
    name: 'emily',
    role: 'admin',
    email: 'emilyson@edutech.edu',
  };

  login(): void {
    this.loggedInSignal.set(true);
  }

  logout(): void {
    this.loggedInSignal.set(false);
  }
}